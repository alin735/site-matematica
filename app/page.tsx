import Link from 'next/link'
import { BookOpen, Calculator, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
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

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-balance text-foreground">
            Bem-vindo!
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-balance">
            Este site reúne, de forma clara e acessível, os principais conteúdos de Matemática A do 10.º e 11.º anos.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed text-balance">
            Foi pensado como um guia rápido de revisão para ajudar qualquer estudante a compreender, relembrar e consolidar os temas essenciais antes de testes e exames.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed text-balance">
            Explora cada unidade, consulta as definições e exemplos e usa este recurso para estudar de forma mais simples e organizada.
          </p>
        </div>
      </section>

      {/* Organization Section */}
      <section className="container mx-auto px-4 pb-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <h3 className="text-3xl font-bold text-center text-foreground">Organização do site</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* 10º Ano Card */}
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <BookOpen className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-2xl">10º ano</CardTitle>
                </div>
                <CardDescription>
                  Explora os conteúdos fundamentais do décimo ano
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/10-ano/modelos-matematicos" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Modelos matemáticos para a cidadania
                  </Button>
                </Link>
                <Link href="/10-ano/estatistica" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Estatística
                  </Button>
                </Link>
                <Link href="/10-ano/geometria-sintetica" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Geometria sintética no plano
                  </Button>
                </Link>
                <Link href="/10-ano/funcoes" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Funções
                  </Button>
                </Link>
                <Link href="/10-ano/geometria-analitica" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Geometria analítica
                  </Button>
                </Link>
                <Link href="/10-ano" className="block mt-4">
                  <Button className="w-full">Ver todos os temas do 10º ano</Button>
                </Link>
              </CardContent>
            </Card>

            {/* 11º Ano Card */}
            <Card className="group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <BookOpen className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-2xl">11º ano</CardTitle>
                </div>
                <CardDescription>
                  Explora os conteúdos avançados do décimo primeiro ano
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/11-ano/trigonometria" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Trigonometria. Funções trigonométricas
                  </Button>
                </Link>
                <Link href="/11-ano/produto-escalar" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Produto escalar
                  </Button>
                </Link>
                <Link href="/11-ano/contagem" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Contagem
                  </Button>
                </Link>
                <Link href="/11-ano/sucessoes" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Sucessões
                  </Button>
                </Link>
                <Link href="/11-ano/funcoes-polinomiais" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Funções polinomiais e racionais
                  </Button>
                </Link>
                <Link href="/11-ano/calculo-diferencial" className="block">
                  <Button variant="ghost" className="w-full justify-start text-left h-auto py-3">
                    Cálculo diferencial
                  </Button>
                </Link>
                <Link href="/11-ano" className="block mt-4">
                  <Button className="w-full">Ver todos os temas do 11º ano</Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Glossário Card */}
          <Card className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-accent/10">
                  <FileText className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">Glossário</CardTitle>
              </div>
              <CardDescription>
                Consulta rápida de definições e fórmulas importantes
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4">
              <Link href="/glossario/definicoes" className="flex-1">
                <Button variant="outline" className="w-full h-auto py-4 bg-transparent">
                  <div className="text-center">
                    <div className="font-semibold">Definições importantes</div>
                    <div className="text-sm text-muted-foreground mt-1">Conceitos essenciais</div>
                  </div>
                </Button>
              </Link>
              <Link href="/glossario/formulas" className="flex-1">
                <Button variant="outline" className="w-full h-auto py-4 bg-transparent">
                  <div className="text-center">
                    <div className="font-semibold">Principais fórmulas</div>
                    <div className="text-sm text-muted-foreground mt-1">Fórmulas mais usadas</div>
                  </div>
                </Button>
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
