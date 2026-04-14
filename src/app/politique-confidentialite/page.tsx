import { Metadata } from "next";

export const metadata: Metadata = { title: "Politique de Confidentialite" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-black text-white">Politique de Confidentialite</h1>
      <div className="mt-8 space-y-6 text-sm text-muted-foreground">
        <p>EliteDarts s&apos;engage a proteger la vie privee de ses utilisateurs. Cette politique de confidentialite decrit les informations que nous collectons et comment elles sont utilisees.</p>
        <div>
          <h2 className="text-lg font-bold text-white mb-2">Donnees collectees</h2>
          <p>Nous collectons les informations necessaires au traitement de vos commandes : nom, adresse email, adresse de livraison, et informations de paiement.</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white mb-2">Utilisation des donnees</h2>
          <p>Vos donnees sont utilisees exclusivement pour le traitement de vos commandes, la communication relative a vos achats, et l&apos;amelioration de nos services.</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white mb-2">Securite</h2>
          <p>Toutes les transactions sont securisees par Stripe. Nous ne stockons pas vos informations de paiement sur nos serveurs.</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white mb-2">Vos droits</h2>
          <p>Conformement au RGPD, vous disposez d&apos;un droit d&apos;acces, de modification et de suppression de vos donnees personnelles. Contactez-nous a commande@elitedarts.fr.</p>
        </div>
      </div>
    </div>
  );
}
