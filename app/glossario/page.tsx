import Link from 'next/link'
import { ArrowLeft, BookOpenText, Calculator, FileCode } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function GlossarioPage() {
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
              Glossário
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              O glossário corresponde a uma ferramenta onde estão reunidos os elementos essenciais da Matemática A do 10º e 11º anos, permitindo uma consulta ágil da matéria sempre que necessário, sem ter de percorrer todo o conteúdo do site.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Está organizado em duas secções:
            </p>
          </div>

          {/* Glossary Options */}
          <div className="grid md:grid-cols-2 gap-6 pt-8">
            <Link href="/glossario/definicoes">
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 rounded-lg bg-accent/10">
                      <BookOpenText className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl">Definições importantes</CardTitle>
                  <CardDescription className="text-base">
                    Consulta rápida das definições e conceitos mais relevantes de cada tema, organizados de forma clara e acessível.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">
                    Ver definições
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/glossario/formulas">
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 rounded-lg bg-accent/10">
                      <FileCode className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl">Principais fórmulas</CardTitle>
                  <CardDescription className="text-base">
                    Acesso direto às fórmulas mais importantes e frequentemente utilizadas em cada unidade temática.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">
                    Ver fórmulas
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Additional Info */}
          <div className="bg-muted/50 rounded-lg p-6 mt-8">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Dica:</strong> Utiliza este glossário como referência rápida durante o teu estudo. É uma excelente ferramenta para consolidar conhecimentos antes de testes e exames.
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
