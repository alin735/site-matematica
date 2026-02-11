import Link from 'next/link'
import { ArrowLeft, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function FormulasPage() {
  const formulas = [
    {
      categoria: '10º Ano',
      subcategorias: [
        {
          tema: 'Estatística',
          formulas: [
            {
              nome: 'Média Aritmética',
              formula: '$$\\bar{x} = \\frac{x_1 + x_2 + ... + x_n}{n} = \\frac{\\sum_{i=1}^{n} x_i}{n}$$'
            },
            {
              nome: 'Variância',
              formula: '$$\\sigma^2 = \\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n}$$'
            },
            {
              nome: 'Desvio Padrão',
              formula: '$$\\sigma = \\sqrt{\\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n}}$$'
            }
          ]
        },
        {
          tema: 'Funções',
          formulas: [
            {
              nome: 'Função Afim',
              formula: '$$f(x) = ax + b$$'
            },
            {
              nome: 'Função Quadrática',
              formula: '$$f(x) = ax^2 + bx + c$$'
            },
            {
              nome: 'Fórmula Resolvente',
              formula: '$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$'
            },
            {
              nome: 'Coordenadas do Vértice',
              formula: '$$x_v = -\\frac{b}{2a}, \\quad y_v = -\\frac{\\Delta}{4a}$$ onde $$\\Delta = b^2 - 4ac$$'
            }
          ]
        },
        {
          tema: 'Geometria Analítica',
          formulas: [
            {
              nome: 'Distância entre Pontos',
              formula: '$$d(A,B) = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$'
            },
            {
              nome: 'Ponto Médio',
              formula: '$$M = \\left(\\frac{x_A + x_B}{2}, \\frac{y_A + y_B}{2}\\right)$$'
            },
            {
              nome: 'Equação Reduzida da Reta',
              formula: '$$y = mx + b$$'
            },
            {
              nome: 'Equação da Circunferência',
              formula: '$$(x - a)^2 + (y - b)^2 = r^2$$'
            }
          ]
        }
      ]
    },
    {
      categoria: '11º Ano',
      subcategorias: [
        {
          tema: 'Trigonometria',
          formulas: [
            {
              nome: 'Identidade Fundamental',
              formula: '$$\\sin^2(x) + \\cos^2(x) = 1$$'
            },
            {
              nome: 'Tangente',
              formula: '$$\\tan(x) = \\frac{\\sin(x)}{\\cos(x)}$$'
            },
            {
              nome: 'Seno da Soma',
              formula: '$$\\sin(a + b) = \\sin(a)\\cos(b) + \\cos(a)\\sin(b)$$'
            },
            {
              nome: 'Cosseno da Soma',
              formula: '$$\\cos(a + b) = \\cos(a)\\cos(b) - \\sin(a)\\sin(b)$$'
            }
          ]
        },
        {
          tema: 'Produto Escalar',
          formulas: [
            {
              nome: 'Produto Escalar',
              formula: '$$\\vec{u} \\cdot \\vec{v} = |\\vec{u}| \\times |\\vec{v}| \\times \\cos(\\theta)$$'
            },
            {
              nome: 'Produto Escalar (Coordenadas)',
              formula: '$$\\vec{u} \\cdot \\vec{v} = u_x \\times v_x + u_y \\times v_y$$'
            },
            {
              nome: 'Norma de um Vetor',
              formula: '$$|\\vec{u}| = \\sqrt{u_x^2 + u_y^2}$$'
            }
          ]
        },
        {
          tema: 'Sucessões',
          formulas: [
            {
              nome: 'Termo Geral PA',
              formula: '$$u_n = u_1 + (n-1)r$$'
            },
            {
              nome: 'Soma dos Termos PA',
              formula: '$$S_n = \\frac{n(u_1 + u_n)}{2}$$'
            },
            {
              nome: 'Termo Geral PG',
              formula: '$$u_n = u_1 \\times r^{n-1}$$'
            },
            {
              nome: 'Soma dos Termos PG',
              formula: '$$S_n = u_1 \\times \\frac{r^n - 1}{r - 1}$$ (se $$r \\neq 1$$)'
            }
          ]
        },
        {
          tema: 'Cálculo Diferencial',
          formulas: [
            {
              nome: 'Definição de Derivada',
              formula: '$$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$'
            },
            {
              nome: 'Derivada da Potência',
              formula: '$$(x^n)\' = n \\times x^{n-1}$$'
            },
            {
              nome: 'Derivada da Soma',
              formula: '$$(f + g)\' = f\' + g\'$$'
            },
            {
              nome: 'Derivada do Produto',
              formula: '$$(f \\times g)\' = f\' \\times g + f \\times g\'$$'
            },
            {
              nome: 'Derivada do Quociente',
              formula: '$$\\left(\\frac{f}{g}\\right)\' = \\frac{f\' \\times g - f \\times g\'}{g^2}$$'
            }
          ]
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Calculator className="h-8 w-8 text-accent" />
            <h1 className="text-2xl font-bold text-foreground">Matemática A em Revisão</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Back Button */}
          <Link href="/glossario">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao glossário
            </Button>
          </Link>

          {/* Title Section */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Principais Fórmulas
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Acesso rápido às fórmulas mais importantes de Matemática A. Utiliza esta secção como referência durante o teu estudo e resolução de exercícios.
            </p>
          </div>

          {/* Formulas by Category */}
          <div className="space-y-8 pt-8">
            {formulas.map((anoCategoria, anoIdx) => (
              <div key={anoIdx} className="space-y-6">
                <h3 className="text-3xl font-bold text-foreground">{anoCategoria.categoria}</h3>
                
                <div className="grid gap-6">
                  {anoCategoria.subcategorias.map((sub, subIdx) => (
                    <Card key={subIdx}>
                      <CardHeader>
                        <CardTitle className="text-xl">{sub.tema}</CardTitle>
                        <CardDescription>
                          Fórmulas essenciais de {sub.tema.toLowerCase()}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {sub.formulas.map((f, fIdx) => (
                            <div key={fIdx} className="space-y-2">
                              <h4 className="font-semibold text-foreground">{f.nome}</h4>
                              <div className="bg-muted/50 rounded-lg p-4 overflow-x-auto">
                                <div className="text-center">{f.formula}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="bg-muted/50 rounded-lg p-6 mt-8">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Dica:</strong> Pratica estas fórmulas regularmente e procura compreender de onde vêm, não apenas memorizá-las. Isso ajudará na resolução de problemas mais complexos.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>Matemática A em Revisão - Resumo dos conteúdos do 10º e 11º anos</p>
        </div>
      </footer>
    </div>
  )
}
