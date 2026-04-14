import { Metadata } from "next";

export const metadata: Metadata = { title: "CGV et CGU" };

export default function CGVPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-black text-white">Conditions Generales de Vente et d&apos;Utilisation</h1>
      <div className="mt-8 prose prose-invert prose-sm max-w-none space-y-6 text-muted-foreground">
        <p>Les presentes conditions generales de vente (CGV) s&apos;appliquent a toutes les ventes effectuees par EliteDarts, SAS au capital social, dont le siege social est situe a Maillane (13910), France.</p>
        <h2 className="text-lg font-bold text-white">Article 1 - Objet</h2>
        <p>Les presentes CGV regissent les ventes de produits de flechettes et accessoires commercialises par EliteDarts sur le site elitedarts.fr.</p>
        <h2 className="text-lg font-bold text-white">Article 2 - Prix</h2>
        <p>Les prix sont indiques en euros toutes taxes comprises (TTC). EliteDarts se reserve le droit de modifier ses prix a tout moment.</p>
        <h2 className="text-lg font-bold text-white">Article 3 - Commandes</h2>
        <p>Toute commande implique l&apos;acceptation des presentes CGV. La confirmation de commande entraine la formation du contrat de vente.</p>
        <h2 className="text-lg font-bold text-white">Article 4 - Livraison</h2>
        <p>Les produits sont livres en France metropolitaine sous 3 jours ouvrés. Les frais de livraison sont offerts.</p>
        <h2 className="text-lg font-bold text-white">Article 5 - Retours</h2>
        <p>Conformement a la legislation, vous disposez d&apos;un delai de 30 jours a compter de la reception pour retourner votre commande.</p>
      </div>
    </div>
  );
}
