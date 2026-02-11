import Link from 'next/link'
import { ArrowLeft, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Ano11Page() {
  const topics = [
    {
      title: 'Trigonometria. Funções trigonométricas',
      href: '/11-ano/trigonometria',
      description: 'Ângulos, círculo trigonométrico, funções seno, cosseno e tangente.'
    },
    {
      title: 'Produto escalar',
      href: '/11-ano/produto-escalar',
      description: 'Vetores, produto escalar, ângulos entre vetores e aplicações.'
    },
    {
      title: 'Contagem',
      href: '/11-ano/contagem',
      description: 'Princípios de contagem, permutações, arranjos e combinações.'
    },
    {
      title: 'Sucessões',
      href: '/11-ano/sucessoes',
      description: 'Sucessões numéricas, progressões aritméticas e geométricas, limites.'
    },
    {
      title: 'Funções polinomiais e racionais',
      href: '/11-ano/funcoes-polinomiais',
      description: 'Polinómios, funções racionais, assíntotas e comportamento assintótico.'
    },
    {
      title: 'Cálculo diferencial',
      href: '/11-ano/calculo-diferencial',
      description: 'Derivadas, regras de derivação, taxa de variação e aplicações.'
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
          <Link href="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar à página inicial
            </Button>
          </Link>

          {/* Title Section */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              11º ano em revisão
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nesta página encontras todos os temas estudados no 11.º ano de Matemática A, organizados de forma simples e clara.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Cada tópico inclui uma explicação resumida e exemplos resolvidos para te ajudar a rever rapidamente os conteúdos e a preparar testes e avaliações.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Escolhe um dos temas abaixo para começar a revisão.
            </p>
          </div>

          {/* Topics Grid */}
          <div className="grid gap-4 pt-8">
            {topics.map((topic) => (
              <Link key={topic.href} href={topic.href}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="text-xl">{topic.title}</CardTitle>
                    <CardDescription>{topic.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="gap-2">
                      Ver conteúdo
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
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
