import Link from 'next/link'
import { ArrowLeft, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export default function DefinicoesPage() {
  const definicoes = [
    {
      categoria: '10º Ano',
      items: [
        {
          termo: 'Função',
          definicao: 'Uma função $$f$$ de $$A$$ em $$B$$ é uma correspondência que a cada elemento de $$A$$ (domínio) associa um e um só elemento de $$B$$ (contradomínio).'
        },
        {
          termo: 'Domínio',
          definicao: 'Conjunto de partida de uma função, ou seja, o conjunto de todos os valores que a variável independente pode assumir.'
        },
        {
          termo: 'Contradomínio',
          definicao: 'Conjunto de chegada de uma função, que contém todos os possíveis valores de saída.'
        },
        {
          termo: 'Função Afim',
          definicao: 'Função da forma $$f(x) = ax + b$$, onde $$a$$ e $$b$$ são números reais e $$a \\neq 0$$. O seu gráfico é uma reta.'
        },
        {
          termo: 'Função Quadrática',
          definicao: 'Função da forma $$f(x) = ax^2 + bx + c$$, onde $$a$$, $$b$$ e $$c$$ são números reais e $$a \\neq 0$$. O seu gráfico é uma parábola.'
        },
        {
          termo: 'Média Aritmética',
          definicao: 'Medida de localização central calculada pela soma de todos os valores dividida pelo número de observações: $$\\bar{x} = \\frac{x_1 + x_2 + ... + x_n}{n}$$'
        },
        {
          termo: 'Mediana',
          definicao: 'Valor que divide um conjunto ordenado de dados em duas partes iguais, deixando 50% dos dados abaixo e 50% acima.'
        },
        {
          termo: 'Desvio Padrão',
          definicao: 'Medida de dispersão que indica o quanto os dados se afastam da média. Quanto maior o desvio padrão, maior a dispersão dos dados.'
        }
      ]
    },
    {
      categoria: '11º Ano',
      items: [
        {
          termo: 'Trigonometria',
          definicao: 'Ramo da matemática que estuda as relações entre os lados e ângulos dos triângulos, especialmente através das funções trigonométricas.'
        },
        {
          termo: 'Radiano',
          definicao: 'Unidade de medida de ângulos. Um radiano corresponde ao ângulo central de uma circunferência cujo arco tem comprimento igual ao raio. $$2\\pi$$ radianos = 360°'
        },
        {
          termo: 'Vetor',
          definicao: 'Ente matemático caracterizado por direção, sentido e comprimento (norma). Pode ser representado por um segmento de reta orientado.'
        },
        {
          termo: 'Produto Escalar',
          definicao: 'Operação entre dois vetores $$\\vec{u}$$ e $$\\vec{v}$$ que resulta num número real: $$\\vec{u} \\cdot \\vec{v} = |\\vec{u}| \\times |\\vec{v}| \\times \\cos(\\theta)$$'
        },
        {
          termo: 'Sucessão',
          definicao: 'Função cujo domínio é $$\\mathbb{N}$$ ou um seu subconjunto infinito. Representa uma sequência ordenada de números.'
        },
        {
          termo: 'Progressão Aritmética (PA)',
          definicao: 'Sucessão em que a diferença entre dois termos consecutivos é constante (razão $$r$$): $$u_{n+1} = u_n + r$$'
        },
        {
          termo: 'Progressão Geométrica (PG)',
          definicao: 'Sucessão em que o quociente entre dois termos consecutivos é constante (razão $$r$$): $$u_{n+1} = u_n \\times r$$'
        },
        {
          termo: 'Limite',
          definicao: 'Valor para o qual uma sucessão ou função se aproxima quando a variável independente tende para determinado valor.'
        },
        {
          termo: 'Derivada',
          definicao: 'Taxa de variação instantânea de uma função num ponto. Geometricamente, representa o declive da reta tangente ao gráfico da função nesse ponto: $$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$'
        },
        {
          termo: 'Assíntota',
          definicao: 'Reta à qual o gráfico de uma função se aproxima indefinidamente, mas nunca toca (exceto casos especiais). Pode ser vertical, horizontal ou oblíqua.'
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
        <div className="max-w-4xl mx-auto space-y-8">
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
              Definições Importantes
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Consulta rápida das definições e conceitos essenciais de Matemática A. Utiliza esta secção para esclarecer dúvidas e consolidar o teu conhecimento.
            </p>
          </div>

          {/* Definitions by Category */}
          <div className="space-y-6 pt-8">
            {definicoes.map((categoria, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle className="text-2xl">{categoria.categoria}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {categoria.items.map((item, itemIdx) => (
                      <AccordionItem key={itemIdx} value={`item-${idx}-${itemIdx}`}>
                        <AccordionTrigger className="text-left font-semibold">
                          {item.termo}
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="text-muted-foreground leading-relaxed">
                            {item.definicao}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Note */}
          <div className="bg-muted/50 rounded-lg p-6 mt-8">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Nota:</strong> Estas definições são resumos dos conceitos mais importantes. Para um estudo mais aprofundado, consulta as páginas específicas de cada tema.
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
