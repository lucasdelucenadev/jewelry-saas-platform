'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'

const JEWELRY_TYPES = [
  { value: 'RING', label: 'Anel' },
  { value: 'NECKLACE', label: 'Colar' },
  { value: 'EARRING', label: 'Brinco' },
  { value: 'BRACELET', label: 'Pulseira' },
  { value: 'PENDANT', label: 'Pingente' },
  { value: 'CHAIN', label: 'Corrente' },
  { value: 'WATCH', label: 'Relógio' },
  { value: 'OTHER', label: 'Outro' }
]

export default function NewProductPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    type: 'RING' as const,
    material: '',
    karat: '',
    weight: '',
    stones: '',
    certificates: '',
    costPrice: '',
    salePrice: '',
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!session) {
      alert('Sessão expirada. Faça login novamente.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          karat: formData.karat ? parseFloat(formData.karat) : undefined,
          weight: formData.weight ? parseFloat(formData.weight) : undefined,
          costPrice: parseFloat(formData.costPrice),
          salePrice: parseFloat(formData.salePrice),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        router.push('/dashboard/products')
      } else {
        alert('Erro ao criar produto: ' + (data.error || 'Erro desconhecido'))
      }
    } catch (error) {
      console.error('Erro ao criar produto:', error)
      alert('Erro ao criar produto')
    } finally {
      setLoading(false)
    }
  }

  if (!session) {
    return <div>Carregando...</div>
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/dashboard/products">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Novo Produto</h1>
          <p className="text-muted-foreground">Cadastre uma nova joia no seu catálogo</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informações Básicas */}
          <Card>
            <CardHeader>
              <CardTitle>Informações Básicas</CardTitle>
              <CardDescription>Dados principais do produto</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Nome *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ex: Anel de Ouro 18k"
                  required
                />
              </div>

              <div>
                <Label htmlFor="code">Código *</Label>
                <Input
                  id="code"
                  value={formData.code}
                  onChange={(e) => handleInputChange('code', e.target.value)}
                  placeholder="Ex: ANE-001"
                  required
                />
              </div>

              <div>
                <Label htmlFor="type">Tipo de Joia *</Label>
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  required
                >
                  {JEWELRY_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Descrição detalhada do produto..."
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
            </CardContent>
          </Card>

          {/* Características Técnicas */}
          <Card>
            <CardHeader>
              <CardTitle>Características Técnicas</CardTitle>
              <CardDescription>Materiais e especificações</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="material">Material *</Label>
                <Input
                  id="material"
                  value={formData.material}
                  onChange={(e) => handleInputChange('material', e.target.value)}
                  placeholder="Ex: Ouro 18k, Prata 925"
                  required
                />
              </div>

              <div>
                <Label htmlFor="karat">Quilates</Label>
                <Input
                  id="karat"
                  type="number"
                  step="0.1"
                  value={formData.karat}
                  onChange={(e) => handleInputChange('karat', e.target.value)}
                  placeholder="Ex: 18.0"
                />
              </div>

              <div>
                <Label htmlFor="weight">Peso (gramas)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => handleInputChange('weight', e.target.value)}
                  placeholder="Ex: 5.2"
                />
              </div>

              <div>
                <Label htmlFor="stones">Pedras Preciosas</Label>
                <Input
                  id="stones"
                  value={formData.stones}
                  onChange={(e) => handleInputChange('stones', e.target.value)}
                  placeholder="Ex: Diamante 0.5ct, Rubi 0.3ct"
                />
              </div>

              <div>
                <Label htmlFor="certificates">Certificados</Label>
                <Input
                  id="certificates"
                  value={formData.certificates}
                  onChange={(e) => handleInputChange('certificates', e.target.value)}
                  placeholder="Ex: IGI, GIA, HRD"
                />
              </div>
            </CardContent>
          </Card>

          {/* Preços */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Preços</CardTitle>
              <CardDescription>Valores de custo e venda</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="costPrice">Preço de Custo *</Label>
                  <Input
                    id="costPrice"
                    type="number"
                    step="0.01"
                    value={formData.costPrice}
                    onChange={(e) => handleInputChange('costPrice', e.target.value)}
                    placeholder="0.00"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="salePrice">Preço de Venda *</Label>
                  <Input
                    id="salePrice"
                    type="number"
                    step="0.01"
                    value={formData.salePrice}
                    onChange={(e) => handleInputChange('salePrice', e.target.value)}
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              {formData.costPrice && formData.salePrice && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <div className="text-sm text-muted-foreground">
                    Margem de Lucro: R$ {(parseFloat(formData.salePrice) - parseFloat(formData.costPrice)).toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Percentual: {((parseFloat(formData.salePrice) - parseFloat(formData.costPrice)) / parseFloat(formData.costPrice) * 100).toFixed(1)}%
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Botões de Ação */}
        <div className="flex justify-end gap-4 mt-6">
          <Link href="/dashboard/products">
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </Link>
          <Button type="submit" disabled={loading}>
            <Save className="w-4 h-4 mr-2" />
            {loading ? 'Salvando...' : 'Salvar Produto'}
          </Button>
        </div>
      </form>
    </div>
  )
}
