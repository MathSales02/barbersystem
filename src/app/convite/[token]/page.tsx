import Link from "next/link";
import { Scissors } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/server";
import { acceptInvite } from "@/app/actions/invites";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type InviteInfo = {
  barber_name: string | null;
  barbershop_name: string;
  accepted: boolean;
};

export default async function InvitePage(props: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { token } = await props.params;
  const { error } = await props.searchParams;
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  let invite: InviteInfo | null = null;
  if (UUID_RE.test(token)) {
    const { data } = await supabase.rpc("get_barber_invite", { p_token: token });
    invite = (Array.isArray(data) ? data[0] : data) ?? null;
  }

  const redirectParam = encodeURIComponent(`/convite/${token}`);

  return (
    <main className="flex min-h-screen w-full items-center justify-center p-6">
      <Card className="w-full max-w-md p-8 bg-black/60 border-white/10 text-center">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Scissors className="w-6 h-6 text-primary" />
        </div>

        {!invite ? (
          <>
            <h1 className="text-2xl font-bold font-heading">Convite inválido</h1>
            <p className="text-muted-foreground mt-2">Peça um novo link ao dono da barbearia.</p>
          </>
        ) : invite.accepted ? (
          <>
            <h1 className="text-2xl font-bold font-heading">Convite já utilizado</h1>
            <p className="text-muted-foreground mt-2">Entre com a sua conta para ver sua agenda.</p>
            <Link href="/login" className="block mt-6">
              <Button variant="primary" className="w-full">Entrar</Button>
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold font-heading">Você foi convidado!</h1>
            <p className="text-muted-foreground mt-2">
              {invite.barber_name ? `${invite.barber_name}, a` : "A"} barbearia{" "}
              <strong className="text-foreground">{invite.barbershop_name}</strong> convidou você para a equipe.
            </p>

            {error && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-500 text-sm">
                {error}
              </div>
            )}

            {user ? (
              <form action={acceptInvite} className="mt-6">
                <input type="hidden" name="token" value={token} />
                <Button type="submit" variant="primary" className="w-full">
                  Aceitar convite como {user.email}
                </Button>
              </form>
            ) : (
              <div className="mt-6 space-y-3">
                <Link href={`/register?redirect=${redirectParam}`} className="block">
                  <Button variant="primary" className="w-full">Criar minha conta</Button>
                </Link>
                <Link href={`/login?redirect=${redirectParam}`} className="block">
                  <Button variant="outline" className="w-full">Já tenho conta</Button>
                </Link>
              </div>
            )}
          </>
        )}
      </Card>
    </main>
  );
}
