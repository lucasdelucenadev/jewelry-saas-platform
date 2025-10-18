import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Gem, Users, ShoppingCart, BarChart3, Shield, Zap } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Gem,
      title: 'Gestão de Produtos',
      description: 'Cadastre joias com fotos, materiais, quilates e certificados'
    },
    {
      icon: ShoppingCart,
      title: 'Controle de Estoque',
      description: 'Acompanhe entrada, saída e alertas de baixa de estoque'
    },
    {
      icon: Users,
      title: 'CRM de Clientes',
      description: 'Gerencie relacionamento e histórico de compras'
    },
    {
      icon: BarChart3,
      title: 'Relatórios Avançados',
      description: 'Analise vendas, rentabilidade e indicadores de performance'
    },
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Dados protegidos com isolamento por tenant'
    },
    {
      icon: Zap,
      title: 'Integrações',
      description: 'Conecte com pagamentos, e-commerce e sistemas fiscais'
    }
  ]

  const plans = [
    {
      name: 'Básico',
      price: 'R$ 49',
      period: '/mês',
      description: 'Ideal para joalherias pequenas',
      features: [
        'Até 200 produtos',
        'Controle de estoque básico',
        'Vendas simples',
        'Gestão de clientes',
        'Suporte por email'
      ],
      popular: false
    },
    {
      name: 'Profissional',
      price: 'R$ 99',
      period: '/mês',
      description: 'Para joalherias em crescimento',
      features: [
        'Produtos ilimitados',
        'Relatórios avançados',
        'Sistema de reparos',
        'Integrações básicas',
        'Suporte prioritário'
      ],
      popular: true
    },
    {
      name: 'Premium',
      price: 'R$ 149',
      period: '/mês',
      description: 'Para joalherias grandes',
      features: [
        'Multiusuário',
        'Consignação',
        'Todas as integrações',
        'Suporte 24/7',
        'Treinamento personalizado'
      ],
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Gem className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">JewelrySaaS</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/signin">
                <Button variant="outline">Entrar</Button>
              </Link>
              <Link href="/auth/signup">
                <Button>Começar Grátis</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            A Plataforma Completa para
            <span className="text-primary"> Joalherias</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Gerencie estoque, vendas, clientes, reparos e muito mais em uma única plataforma.
            Feito especialmente para joalherias que querem crescer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8">
                Teste Grátis por 14 dias
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="text-lg px-8">
                Ver Funcionalidades
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Tudo que sua joalheria precisa</h2>
            <p className="text-xl text-muted-foreground">
              Funcionalidades desenvolvidas especialmente para o mercado de joias
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 w-fit">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Planos que cabem no seu bolso</h2>
            <p className="text-xl text-muted-foreground">
              Escolha o plano ideal para o tamanho da sua joalheria
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card key={plan.name} className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Mais Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="text-4xl font-bold">
                    {plan.price}
                    <span className="text-lg font-normal text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/auth/signup" className="w-full">
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? "default" : "outline"}
                    >
                      Começar Agora
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Pronto para revolucionar sua joalheria?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Junte-se a centenas de joalherias que já usam nossa plataforma
          </p>
          <Link href="/auth/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Começar Teste Grátis
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Gem className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">JewelrySaaS</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2024 JewelrySaaS. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
