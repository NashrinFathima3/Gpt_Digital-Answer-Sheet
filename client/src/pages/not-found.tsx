import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-background" data-testid="page-not-found">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 md:px-6">
        <Card className="w-full max-w-md shadow-[var(--shadow-sm)]" data-testid="card-not-found">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3" data-testid="row-not-found">
              <div
                className="grid h-10 w-10 place-items-center rounded-xl border bg-card"
                data-testid="icon-not-found"
              >
                <AlertCircle className="h-5 w-5 text-destructive" />
              </div>
              <div className="flex-1">
                <h1 className="font-serif text-2xl tracking-tight" data-testid="text-404-title">
                  Page not found
                </h1>
                <p className="mt-1 text-sm text-muted-foreground" data-testid="text-404-desc">
                  The page you're looking for doesn't exist in this prototype.
                </p>
                <Link href="/login">
                  <Button variant="secondary" className="mt-4" data-testid="button-go-login">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to login
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
