import { Truck, Package, RotateCcw, Clock, MapPin, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { BreadcrumbNav } from "@/components/breadcrumb-nav";
import { companyInfo } from "@/lib/data";

const deliveryOptions = [
  {
    icon: Truck,
    title: "Livraison Standard",
    delay: "3-5 jours ouvrés",
    price: "4,90€",
    freeFrom: "Gratuite dès 50€",
    description: "Livraison à domicile par Colissimo",
  },
  {
    icon: Package,
    title: "Livraison Express",
    delay: "24-48h",
    price: "9,90€",
    freeFrom: "Gratuite dès 100€",
    description: "Livraison à domicile par Chronopost",
  },
  {
    icon: MapPin,
    title: "Point Relais",
    delay: "3-5 jours ouvrés",
    price: "3,90€",
    freeFrom: "Gratuit dès 40€",
    description: "Retrait dans un point relais proche de chez vous",
  },
  {
    icon: Clock,
    title: "Retrait en Boutique",
    delay: "Disponible sous 2h",
    price: "Gratuit",
    freeFrom: "",
    description: "Retrait à notre boutique parisienne",
  },
];

export default function LivraisonPage() {
  return (
    <div className="py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav items={[{ label: "Livraison & Retours" }]} />

        <h1 className="font-playfair text-3xl font-bold text-foreground sm:text-4xl mb-8">
          Livraison & Retours
        </h1>

        {/* Delivery Options */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl font-semibold mb-6">
            Options de livraison
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {deliveryOptions.map((option) => (
              <Card key={option.title}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                      <option.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{option.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {option.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-medium">{option.delay}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="font-medium text-primary">{option.price}</span>
                      </div>
                      {option.freeFrom && (
                        <p className="text-xs text-accent mt-1">{option.freeFrom}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Delivery Info */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl font-semibold mb-6">
            Informations de livraison
          </h2>
          <div className="prose prose-slate max-w-none">
            <h3 className="font-semibold text-lg mb-2">Zones de livraison</h3>
            <p className="text-muted-foreground mb-4">
              Nous livrons actuellement en France métropolitaine. Pour les DOM-TOM
              et les livraisons internationales, veuillez nous contacter pour
              obtenir un devis personnalisé.
            </p>

            <h3 className="font-semibold text-lg mb-2">Suivi de commande</h3>
            <p className="text-muted-foreground mb-4">
              Un email de confirmation contenant votre numéro de suivi vous sera
              envoyé dès l'expédition de votre colis. Vous pourrez suivre votre
              livraison en temps réel sur le site du transporteur.
            </p>

            <h3 className="font-semibold text-lg mb-2">Emballage</h3>
            <p className="text-muted-foreground mb-4">
              Tous nos produits sont soigneusement emballés pour garantir leur
              intégrité pendant le transport. Les articles fragiles (tasses,
              théières) bénéficient d'une protection renforcée.
            </p>

            <h3 className="font-semibold text-lg mb-2">En cas d'absence</h3>
            <p className="text-muted-foreground">
              En cas d'absence lors de la livraison, un avis de passage sera
              déposé dans votre boîte aux lettres. Vous pourrez retirer votre
              colis dans le bureau de poste ou point relais indiqué, ou demander
              une nouvelle présentation.
            </p>
          </div>
        </section>

        {/* Returns Policy */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl font-semibold mb-6 flex items-center gap-3">
            <RotateCcw className="h-6 w-6 text-primary" />
            Politique de retours
          </h2>
          <div className="prose prose-slate max-w-none">
            <Card className="bg-secondary/50 mb-6">
              <CardContent className="p-6">
                <p className="text-lg font-medium text-foreground mb-2">
                  Satisfait ou remboursé pendant 30 jours
                </p>
                <p className="text-muted-foreground">
                  Nous voulons que vous soyez entièrement satisfait de votre achat.
                  Si ce n'est pas le cas, vous disposez de 30 jours pour nous
                  retourner vos articles.
                </p>
              </CardContent>
            </Card>

            <h3 className="font-semibold text-lg mb-2">Conditions de retour</h3>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
              <li>Les articles doivent être retournés dans leur emballage d'origine</li>
              <li>Les produits ne doivent pas avoir été utilisés</li>
              <li>Les articles doivent être en parfait état de revente</li>
              <li>La preuve d'achat (facture ou bon de commande) doit être jointe</li>
            </ul>

            <h3 className="font-semibold text-lg mb-2">Articles non retournables</h3>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
              <li>Produits alimentaires ouverts (thés, cafés descellés)</li>
              <li>Articles personnalisés ou faits sur mesure</li>
              <li>Produits endommagés par le client</li>
            </ul>

            <h3 className="font-semibold text-lg mb-2">Procédure de retour</h3>
            <ol className="list-decimal list-inside text-muted-foreground mb-4 space-y-2">
              <li>Contactez notre service client par email à {companyInfo.email}</li>
              <li>Indiquez votre numéro de commande et le motif du retour</li>
              <li>Vous recevrez un bon de retour par email</li>
              <li>Emballez soigneusement les articles et joignez le bon de retour</li>
              <li>Déposez le colis dans un bureau de poste ou point relais</li>
            </ol>

            <h3 className="font-semibold text-lg mb-2">Frais de retour</h3>
            <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
              <li><strong>Retour suite à une erreur de notre part :</strong> frais pris en charge par {companyInfo.name}</li>
              <li><strong>Retour suite à un produit défectueux :</strong> frais pris en charge par {companyInfo.name}</li>
              <li><strong>Retour pour convenance personnelle :</strong> frais à la charge du client</li>
            </ul>

            <h3 className="font-semibold text-lg mb-2">Remboursement</h3>
            <p className="text-muted-foreground">
              Le remboursement sera effectué dans un délai de 14 jours suivant la
              réception et la vérification des articles retournés. Le remboursement
              s'effectuera via le même moyen de paiement que celui utilisé lors de
              la commande.
            </p>
          </div>
        </section>

        {/* Exchange */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl font-semibold mb-6">
            Échanges
          </h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-muted-foreground mb-4">
              Vous souhaitez échanger un article contre une autre taille, couleur
              ou un produit différent ? Voici comment procéder :
            </p>
            <ol className="list-decimal list-inside text-muted-foreground space-y-2">
              <li>Effectuez une demande de retour comme indiqué ci-dessus</li>
              <li>Une fois votre retour traité, passez une nouvelle commande pour l'article souhaité</li>
              <li>Si le nouvel article est d'un montant différent, la différence sera remboursée ou facturée</li>
            </ol>
          </div>
        </section>

        {/* Damaged Items */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl font-semibold mb-6 flex items-center gap-3">
            <Shield className="h-6 w-6 text-primary" />
            Colis endommagé
          </h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-muted-foreground mb-4">
              Si vous recevez un colis endommagé, veuillez suivre ces étapes :
            </p>
            <ol className="list-decimal list-inside text-muted-foreground mb-4 space-y-2">
              <li>Émettez des réserves auprès du transporteur lors de la livraison</li>
              <li>Prenez des photos du colis et des articles endommagés</li>
              <li>Contactez-nous dans les 48h suivant la réception à {companyInfo.email}</li>
              <li>Joignez les photos et votre numéro de commande</li>
            </ol>
            <p className="text-muted-foreground">
              Nous traiterons votre demande dans les plus brefs délais et vous
              proposerons un remplacement ou un remboursement.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section>
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-6">
              <h2 className="font-playfair text-xl font-semibold mb-4">
                Une question sur votre livraison ?
              </h2>
              <p className="text-primary-foreground/80 mb-4">
                Notre service client est disponible du lundi au samedi de 10h à 19h
                pour répondre à toutes vos questions.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span>Email : {companyInfo.email}</span>
                <span>Tél : {companyInfo.phone}</span>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
