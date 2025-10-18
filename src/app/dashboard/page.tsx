'use client'

import { useSession } from 'next-auth/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, Users, ShoppingCart, Wrench, TrendingUp, AlertTriangle } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const { data: session } = useSession()

  if (!session) {
    return <div>Carregando...</div>
  }

  const stats = [
    {
      title: 'Total de Produtos',
      value: '0',
      description: 'Produtos cadastrados',
      icon: Package,
      href: '/dashboard/products',
      color: 'text-blue-600'
    },
    {
      title: 'Clientes Ativos',
      value: '0',
      description: 'Clientes cadastrados',
      icon: Users,
      href: '/dashboard/customers',
      color: 'text-green-600'
    },
    {
      title: 'Vendas do Mês',
      value: '0',
      description: 'Vendas realizadas',
      icon: ShoppingCart,
      href: '/dashboard/sales',
      color: 'text-purple-600'
    },
    {
      title: 'Reparos Pendentes',
      value: '0',
      description: 'Aguardando atendimento',
      icon: Wrench,
      href: '/dashboard/repairs',
      color: 'text-orange-600'
    }
  ]

  const quickActions = [
    {
      title: 'Novo Produto',
      description: 'Cadastrar nova joia',
      href: '/dashboard/products/new',
      icon: Package
    },
    {
      title: 'Nova Venda',
      description: 'Registrar venda',
      href: '/dashboard/sales/new',
      icon: ShoppingCart
    },
    {
      title: 'Novo Cliente',
      description: 'Cadastrar cliente',
      href: '/dashboard/customers/new',
      icon: Users
    },
    {
      title: 'Novo Reparo',
      description: 'Registrar serviço',
      href: '/dashboard/repairs/new',
      icon: Wrench
    }
  ]

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Bem-vindo, {session.user.name}! Aqui está um resumo da sua joalheria.
        </p>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link key={stat.title} href={stat.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ações Rápidas */}
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Acesso rápido às principais funcionalidades</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                  <Link key={action.title} href={action.href}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{action.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {action.description}
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Alertas */}
        <Card>
          <CardHeader>
            <CardTitle>Alertas</CardTitle>
            <CardDescription>Situações que precisam de atenção</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium text-yellow-800">Estoque Baixo</div>
                  <div className="text-sm text-yellow-600">
                    Alguns produtos estão com estoque baixo
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium text-blue-800">Meta de Vendas</div>
                  <div className="text-sm text-blue-600">
                    Você está 75% da meta mensal
                  </div>
                </div>
              </div>

              <div className="text-center py-4 text-muted-foreground">
                <div className="text-sm">Nenhum outro alerta no momento</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Informações do Plano */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Informações do Plano</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Plano {session.user.tenantPlan}</div>
              <div className="text-sm text-muted-foreground">
                {session.user.tenantName}
              </div>
            </div>
            <Link href="/dashboard/billing">
              <button className="text-sm text-primary hover:underline">
                Gerenciar Plano
              </button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
