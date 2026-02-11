import Link from 'next/link'
import { ArrowLeft, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function FuncoesPage() {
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
          <Link href="/10-ano">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao 10º ano
            </Button>
          </Link>

          {/* Title Section */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Funções
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              As funções são um dos conceitos mais fundamentais da matemática. Este tópico explora o conceito de função, os diferentes tipos de funções e as suas propriedades.
            </p>
          </div>

          {/* Content Tabs */}
          <Tabs defaultValue="conceito" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="conceito">Conceito</TabsTrigger>
              <TabsTrigger value="tipos">Tipos de Funções</TabsTrigger>
              <TabsTrigger value="exemplos">Exemplos</TabsTrigger>
            </TabsList>

            <TabsContent value="conceito" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>O que é uma Função?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Uma função $$f$$ de um conjunto $$A$$ para um conjunto $$B$$ é uma correspondência que associa a cada elemento $$x$$ de $$A$$ um único elemento $$y$$ de $$B$$.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Escrevemos: $$f: A \to B$$ ou $$y = f(x)$$
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Elementos importantes:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li><strong className="text-foreground">Domínio</strong> ($$D_f$$): conjunto de todos os valores que $$x$$ pode assumir</li>
                      <li><strong className="text-foreground">Contradomínio</strong> ($$CD_f$$): conjunto $$B$$, que contém todos os possíveis valores de saída</li>
                      <li><strong className="text-foreground">Conjunto de chegada</strong>: conjunto de valores efetivamente atingidos pela função</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Notação</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    A notação mais comum para representar uma função é:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    $$f(x) = \text{expressão em } x$$
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Onde $$f$$ é o nome da função, $$x$$ é a variável independente e $$f(x)$$ é o valor da função (variável dependente) para o valor $$x$$.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tipos" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Função Afim</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Uma função afim é definida por:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    $$f(x) = ax + b$$
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Onde $$a$$ e $$b$$ são números reais e $$a \neq 0$$.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Características:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>$$a$$ é o <strong className="text-foreground">declive</strong> (ou coeficiente angular)</li>
                      <li>$$b$$ é a <strong className="text-foreground">ordenada na origem</strong></li>
                      <li>O gráfico é uma <strong className="text-foreground">reta</strong></li>
                      <li>Se $$a > 0$$, a função é <strong className="text-foreground">crescente</strong></li>
                      <li>Se $$a < 0$$, a função é <strong className="text-foreground">decrescente</strong></li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Função Quadrática</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Uma função quadrática é definida por:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    $$f(x) = ax^2 + bx + c$$
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Onde $$a$$, $$b$$ e $$c$$ são números reais e $$a \neq 0$$.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-semibold mb-2 text-foreground">Características:</p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>O gráfico é uma <strong className="text-foreground">parábola</strong></li>
                      <li>Se $$a > 0$$, a parábola tem concavidade voltada para cima</li>
                      <li>Se $$a < 0$$, a parábola tem concavidade voltada para baixo</li>
                      <li>O vértice tem coordenadas: $$V = \left(-\frac{b}{2a}, -\frac{\Delta}{4a}\right)$$</li>
                      <li>Zeros da função: $$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Outras Funções</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <p className="font-semibold text-foreground">Função Constante:</p>
                      <p className="text-muted-foreground">$$f(x) = c$$ (gráfico: reta horizontal)</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Função Linear:</p>
                      <p className="text-muted-foreground">$$f(x) = ax$$ (caso particular da função afim com $$b = 0$$)</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Função Módulo:</p>
                      <p className="text-muted-foreground">$$f(x) = |x|$$ (valor absoluto de $$x$$)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="exemplos" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Exemplo 1: Função Afim</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Considera a função $$f(x) = 2x + 3$$.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <p className="text-muted-foreground"><strong className="text-foreground">Declive:</strong> $$a = 2$$ (função crescente)</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Ordenada na origem:</strong> $$b = 3$$</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Zero da função:</strong> $$2x + 3 = 0 \Rightarrow x = -\frac{3}{2}$$</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Exemplo 2: Função Quadrática</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Considera a função $$f(x) = x^2 - 4x + 3$$.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <p className="text-muted-foreground"><strong className="text-foreground">Coeficientes:</strong> $$a = 1$$, $$b = -4$$, $$c = 3$$</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Discriminante:</strong> $$\Delta = (-4)^2 - 4(1)(3) = 16 - 12 = 4$$</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Zeros:</strong> $$x = \frac{4 \pm 2}{2} = 3 \text{ ou } 1$$</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Vértice:</strong> $$V = (2, -1)$$</p>
                    <p className="text-muted-foreground"><strong className="text-foreground">Concavidade:</strong> Voltada para cima ($$a > 0$$)</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Exemplo 3: Aplicação Prática</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Um táxi cobra uma taxa fixa de 2€ mais 0,80€ por quilómetro percorrido. Qual é a função que relaciona o custo $$C$$ com a distância $$d$$?
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <p className="text-muted-foreground"><strong className="text-foreground">Solução:</strong></p>
                    <p className="text-muted-foreground">$$C(d) = 0.80d + 2$$</p>
                    <p className="text-muted-foreground mt-2">Esta é uma função afim onde:</p>
                    <p className="text-muted-foreground">• $$a = 0.80$$ (custo por km)</p>
                    <p className="text-muted-foreground">• $$b = 2$$ (taxa fixa)</p>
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
              <Link href="/10-ano/geometria-analitica">
                <Button variant="outline" size="sm">Geometria Analítica</Button>
              </Link>
              <Link href="/11-ano/funcoes-polinomiais">
                <Button variant="outline" size="sm">Funções Polinomiais (11º ano)</Button>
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
