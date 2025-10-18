import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const updateProductSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').optional(),
  code: z.string().min(1, 'Código é obrigatório').optional(),
  description: z.string().optional(),
  type: z.enum(['RING', 'NECKLACE', 'EARRING', 'BRACELET', 'PENDANT', 'CHAIN', 'WATCH', 'OTHER']).optional(),
  material: z.string().min(1, 'Material é obrigatório').optional(),
  karat: z.number().optional(),
  weight: z.number().optional(),
  stones: z.string().optional(),
  certificates: z.string().optional(),
  costPrice: z.number().min(0, 'Preço de custo deve ser positivo').optional(),
  salePrice: z.number().min(0, 'Preço de venda deve ser positivo').optional(),
  images: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
})

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.tenantId) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const product = await prisma.product.findFirst({
      where: {
        id: params.id,
        tenantId: session.user.tenantId
      },
      include: {
        inventory: true,
        saleItems: {
          include: {
            sale: {
              include: {
                customer: true
              }
            }
          }
        }
      }
    })

    if (!product) {
      return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error('Erro ao buscar produto:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.tenantId) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = updateProductSchema.parse(body)

    // Verificar se o produto existe e pertence ao tenant
    const existingProduct = await prisma.product.findFirst({
      where: {
        id: params.id,
        tenantId: session.user.tenantId
      }
    })

    if (!existingProduct) {
      return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 })
    }

    // Se o código está sendo alterado, verificar se não existe outro produto com o mesmo código
    if (validatedData.code && validatedData.code !== existingProduct.code) {
      const codeExists = await prisma.product.findUnique({
        where: {
          code_tenantId: {
            code: validatedData.code,
            tenantId: session.user.tenantId
          }
        }
      })

      if (codeExists) {
        return NextResponse.json({ error: 'Código já existe' }, { status: 400 })
      }
    }

    const product = await prisma.product.update({
      where: { id: params.id },
      data: validatedData
    })

    return NextResponse.json(product)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Dados inválidos', details: error.errors }, { status: 400 })
    }
    
    console.error('Erro ao atualizar produto:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.tenantId) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    // Verificar se o produto existe e pertence ao tenant
    const existingProduct = await prisma.product.findFirst({
      where: {
        id: params.id,
        tenantId: session.user.tenantId
      }
    })

    if (!existingProduct) {
      return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 })
    }

    // Soft delete - marcar como inativo
    await prisma.product.update({
      where: { id: params.id },
      data: { isActive: false }
    })

    return NextResponse.json({ message: 'Produto removido com sucesso' })
  } catch (error) {
    console.error('Erro ao remover produto:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}
