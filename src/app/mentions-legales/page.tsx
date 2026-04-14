import { Metadata } from "next";

export const metadata: Metadata = { title: "Mentions Legales" };

export default function MentionsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-black text-white">Mentions Legales</h1>
      <div className="mt-8 space-y-6 text-sm text-muted-foreground">
        <div>
          <h2 className="text-lg font-bold text-white mb-2">Editeur du site</h2>
          <p>EliteDarts<br />Maillane, 13910 France<br />Email : commande@elitedarts.fr<br />Telephone : +33 6 15 63 48 41</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white mb-2">Hebergement</h2>
          <p>Le site est heberge par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA.</p>
        </div>
        <div>
          <h2 className="text-lg font-bold text-white mb-2">Propriete intellectuelle</h2>
          <p>L&apos;ensemble des contenus du site (textes, images, logo) sont la propriete exclusive d&apos;EliteDarts et sont proteges par le droit d&apos;auteur.</p>
        </div>
      </div>
    </div>
  );
}
