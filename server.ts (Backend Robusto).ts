import express from 'express';
import { createServer } from 'vite';
import path from 'path';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// ==================== MIDDLEWARES DE SEGURANÇA ====================
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
  credentials: true
}));

app.use(compression());
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: { error: 'Muitas requisições, tente novamente mais tarde.' }
});
app.use('/api/', limiter);

// ==================== VALIDAÇÕES COM ZOD ====================
const LeadSchema = z.object({
  name: z.string().min(3).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  partnerId: z.string().optional()
});

const ProductSchema = z.object({
  name: z.string().min(3).max(200),
  description: z.string().max(1000),
  price: z.number().positive(),
  category: z.enum(['CLEANSER', 'MOISTURIZER', 'SERUM', 'SUNSCREEN', 'TREATMENT']),
  imageUrl: z.string().url().optional(),
  affiliateUrl: z.string().url().optional()
});

const DiagnosticSchema = z.object({
  skinType: z.enum(['dry', 'oily', 'combination', 'normal', 'sensitive']),
  concerns: z.array(z.enum(['acne', 'aging', 'spots', 'redness', 'dehydration'])),
  age: z.number().min(0).max(120),
  allergies: z.array(z.string()).optional()
});

// ==================== HEALTH CHECK ====================
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// ==================== PRODUCTS API ====================
app.get('/api/products', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;
    
    const where: any = { active: true };
    
    if (category) where.category = category;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice as string);
      if (maxPrice) where.price.lte = parseFloat(maxPrice as string);
    }
    if (search) {
      where.OR = [
        { name: { contains: search as string } },
        { description: { contains: search as string } }
      ];
    }
    
    const products = await prisma.product.findMany({ where });
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Erro ao buscar produtos' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id }
    });
    
    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar produto' });
  }
});

// ==================== DIAGNOSTICS API ====================
app.post('/api/diagnostics/analyze', async (req, res) => {
  try {
    const validatedData = DiagnosticSchema.parse(req.body);
    
    // Algoritmo de análise avançado
    const baseScore = 70;
    let score = baseScore;
    const recommendations: string[] = [];
    const warnings: string[] = [];
    
    // Lógica baseada no tipo de pele
    switch (validatedData.skinType) {
      case 'dry':
        score += 5;
        recommendations.push('Hidratante com ácido hialurônico e ceramidas');
        recommendations.push('Evitar produtos com álcool');
        break;
      case 'oily':
        score -= 5;
        recommendations.push('Gel de limpeza oil-free');
        recommendations.push('Sérum com niacinamida');
        break;
      case 'sensitive':
        score -= 10;
        recommendations.push('Produtos hipoalergênicos');
        recommendations.push('Evitar fragrâncias e corantes');
        break;
    }
    
    // Lógica baseada em preocupações
    if (validatedData.concerns.includes('acne')) {
      recommendations.push('Tratamento com ácido salicílico');
      warnings.push('Evite produtos comedogênicos');
    }
    
    if (validatedData.concerns.includes('aging')) {
      recommendations.push('Sérum de retinol noturno');
      recommendations.push('Protetor solar FPS 50+ diário');
    }
    
    // Ajuste por idade
    if (validatedData.age > 40) {
      score += 5;
      recommendations.push('Produtos com antioxidantes');
    }
    
    // Garantir score entre 0 e 100
    score = Math.min(100, Math.max(0, score));
    
    const result = {
      score,
      recommendations: [...new Set(recommendations)], // Remove duplicatas
      warnings: [...new Set(warnings)],
      skinHealthScore: {
        hydration: Math.floor(Math.random() * 30) + 70,
        elasticity: Math.floor(Math.random() * 30) + 70,
        protection: Math.floor(Math.random() * 30) + 70
      }
    };
    
    res.json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Dados inválidos', details: error.errors });
    }
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Erro na análise' });
  }
});

// ==================== PARTNERS API ====================
app.get('/api/partners', async (req, res) => {
  try {
    const partners = await prisma.partner.findMany({
      where: { active: true }
    });
    res.json(partners);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar parceiros' });
  }
});

// ==================== LEADS API ====================
app.post('/api/leads', async (req, res) => {
  try {
    const validatedData = LeadSchema.parse(req.body);
    
    const lead = await prisma.lead.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone,
        partnerId: validatedData.partnerId,
        source: req.headers.referer || 'direct'
      }
    });
    
    // Log para analytics
    console.log(`[LEAD] Novo lead: ${validatedData.email}`);
    
    res.json({ 
      success: true, 
      message: 'Lead cadastrado com sucesso',
      id: lead.id 
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Dados inválidos', details: error.errors });
    }
    console.error('Lead creation error:', error);
    res.status(500).json({ error: 'Erro ao salvar lead' });
  }
});

// ==================== ANALYTICS TRACKING ====================
app.post('/api/analytics/track', (req, res) => {
  const { event, data } = req.body;
  
  // Log estruturado para analytics
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    type: 'analytics',
    event,
    data,
    ip: req.ip,
    userAgent: req.get('user-agent')
  }));
  
  res.json({ success: true });
});

// ==================== VITE DEVELOPMENT MIDDLEWARE ====================
if (process.env.NODE_ENV !== 'production') {
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'spa'
  });
  app.use(vite.middlewares);
} else {
  // Produção: servir arquivos estáticos com cache
  app.use(express.static(path.join(process.cwd(), 'dist'), {
    maxAge: '1d',
    etag: true,
    immutable: true
  }));
  
  // SPA fallback
  app.get('*', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'dist', 'index.html'));
  });
}

// ==================== ERROR HANDLING MIDDLEWARE ====================
app.use((err: any, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Erro interno do servidor',
    requestId: Math.random().toString(36).substring(7)
  });
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
});