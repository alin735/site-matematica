import Link from 'next/link'
import { ArrowLeft, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { rad, R, Z } from 'some-math-library'; // Assuming these variables are needed from a math library

export default function TrigonometriaPage() {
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
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Back Button */}
          <Link href="/11-ano">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              {'Voltar ao 11º ano'}
            </Button>
          </Link>

          {/* Title Section */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Trigonometria. Funções Trigonométricas
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A trigonometria estuda as relações entre os ângulos e os lados dos triângulos, bem como as funções trigonométricas fundamentais.
            </p>
          </div>

          {/* Content Tabs */}
          <Tabs defaultValue="conceitos" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="conceitos">Conceitos Base</TabsTrigger>
              <TabsTrigger value="funcoes">Funções</TabsTrigger>
              <TabsTrigger value="formulas">Fórmulas</TabsTrigger>
            </TabsList>

            <TabsContent value="conceitos" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Ângulos e Radianos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Um <strong className="text-foreground">radiano</strong> é a medida de um ângulo cujo arco correspondente tem comprimento igual ao raio da circunferência.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <p className="font-semibold text-foreground">Conversão entre graus e radianos:</p>
                    <div className="text-center space-y-2">
                      <p className="text-muted-foreground">$$180 = \\pi \text{ rad}$$</p>
                      <p className="text-muted-foreground">$$360 = 2\\pi \text{ rad}$$</p>
                      <p className="text-muted-foreground">$$1 \text{ rad} = \\frac{180}{\\pi} \\approx 57{,}3$$</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Círculo Trigonométrico</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    O círculo trigonométrico é uma circunferência de raio 1 centrada na origem de um referencial cartesiano. 
                    Permite representar todos os ângulos e as suas funções trigonométricas.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Ângulos notáveis:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>$$0$$ ou $$0 \text{ rad}$$</li>
                      <li>$$30$$ ou $$\\frac{\\pi}{6} \text{ rad}$$</li>
                      <li>$$45$$ ou $$\\frac{\\pi}{4} \text{ rad}$$</li>
                      <li>$$60$$ ou $$\\frac{\\pi}{3} \text{ rad}$$</li>
                      <li>$$90$$ ou $$\\frac{\\pi}{2} \text{ rad}$$</li>
                      <li>$$180$$ ou $$\\pi \text{ rad}$$</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Identidade Fundamental</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    A identidade fundamental da trigonometria relaciona o seno e o cosseno de qualquer ângulo:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    $$\\sin^2(x) + \\cos^2(x) = 1$$
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Esta identidade é válida para todos os valores de $$x$$ e é fundamental para resolver muitos problemas trigonométricos.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="funcoes" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Função Seno</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    A função seno associa a cada ângulo $$x$$ a ordenada do ponto correspondente no círculo trigonométrico.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Propriedades:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>Domínio: $$\\mathbb{R}$$</li>
                      <li>Contradomínio: $$[-1, 1]$$</li>
                      <li>Período: $$2\\pi$$</li>
                      <li>Função ímpar: $$\\sin(-x) = -\\sin(x)$$</li>
                      <li>Zeros: $$x = k\\pi$$, $$k \\in \\mathbb{Z}$$</li>
                    </ul>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Valores notáveis:</p>
                    <div className="space-y-1 text-muted-foreground">
                      <p>$$\\sin(0) = 0$$</p>
                      <p>$$\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$$</p>
                      <p>$$\\sin\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$$</p>
                      <p>$$\\sin\\left(\\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}$$</p>
                      <p>$$\\sin\\left(\\frac{\\pi}{2}\\right) = 1$$</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Função Cosseno</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    A função cosseno associa a cada ângulo $$x$$ a abcissa do ponto correspondente no círculo trigonométrico.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Propriedades:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>Domínio: $$\\mathbb{R}$$</li>
                      <li>Contradomínio: $$[-1, 1]$$</li>
                      <li>Período: $$2\\pi$$</li>
                      <li>Função par: $$\\cos(-x) = \\cos(x)$$</li>
                      <li>Zeros: $$x = \\frac{\\pi}{2} + k\\pi$$, $$k \\in \\mathbb{Z}$$</li>
                    </ul>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Valores notáveis:</p>
                    <div className="space-y-1 text-muted-foreground">
                      <p>$$\\cos(0) = 1$$</p>
                      <p>$$\\cos\\left(\\frac{\\pi}{6}\\right) = \\frac{\\sqrt{3}}{2}$$</p>
                      <p>$$\\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$$</p>
                      <p>$$\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$$</p>
                      <p>$$\\cos\\left(\\frac{\\pi}{2}\\right) = 0$$</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Função Tangente</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    A função tangente é definida como o quociente entre o seno e o cosseno:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    $$\\tan(x) = \\frac{\\sin(x)}{\\cos(x)}$$
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Propriedades:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>{'Domínio: $$\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$$'}</li>
                      <li>Contradomínio: $$\\mathbb{R}$$</li>
                      <li>Período: $$\\pi$$</li>
                      <li>Função ímpar: $$\\tan(-x) = -\\tan(x)$$</li>
                      <li>Zeros: $$x = k\\pi$$, $$k \\in \\mathbb{Z}$$</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="formulas" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Fórmulas de Adição</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold mb-2 text-foreground">Seno da soma e diferença:</p>
                      <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-center">
                        <p className="text-muted-foreground">$$\\sin(a + b) = \\sin(a)\\cos(b) + \\cos(a)\\sin(b)$$</p>
                        <p className="text-muted-foreground">$$\\sin(a - b) = \\sin(a)\\cos(b) - \\cos(a)\\sin(b)$$</p>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold mb-2 text-foreground">Cosseno da soma e diferença:</p>
                      <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-center">
                        <p className="text-muted-foreground">$$\\cos(a + b) = \\cos(a)\\cos(b) - \\sin(a)\\sin(b)$$</p>
                        <p className="text-muted-foreground">$$\\cos(a - b) = \\cos(a)\\cos(b) + \\sin(a)\\sin(b)$$</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fórmulas de Duplicação</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-3 text-center">
                    <p className="text-muted-foreground">$$\\sin(2x) = 2\\sin(x)\\cos(x)$$</p>
                    <p className="text-muted-foreground">$$\\cos(2x) = \\cos^2(x) - \\sin^2(x)$$</p>
                    <p className="text-muted-foreground">$$\\cos(2x) = 2\\cos^2(x) - 1$$</p>
                    <p className="text-muted-foreground">$$\\cos(2x) = 1 - 2\\sin^2(x)$$</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Outras Identidades Importantes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="font-semibold mb-2 text-foreground">Relação seno-cosseno:</p>
                      <p className="text-muted-foreground text-center">$$\\sin\\left(\\frac{\\pi}{2} - x\\right) = \\cos(x)$$</p>
                      <p className="text-muted-foreground text-center">$$\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin(x)$$</p>
                    </div>
                    <div>
                      <p className="font-semibold mb-2 text-foreground">{'Paridade (ângulos simétricos):'}</p>
                      <p className="text-muted-foreground text-center">$$\\sin(\\pi - x) = \\sin(x)$$</p>
                      <p className="text-muted-foreground text-center">$$\\cos(\\pi - x) = -\\cos(x)$$</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Related Topics */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Temas Relacionados</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Link href="/11-ano/produto-escalar">
                <Button variant="outline" size="sm">Produto Escalar</Button>
              </Link>
              <Link href="/11-ano/calculo-diferencial">
                <Button variant="outline" size="sm">Cálculo Diferencial</Button>
              </Link>
              <Link href="/glossario/formulas">
                <Button variant="outline" size="sm">Fórmulas Importantes</Button>
              </Link>
            </CardContent>
          </Card>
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
