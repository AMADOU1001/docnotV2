import React, { useState, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Download, FileText, RotateCcw } from "lucide-react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Label } from "./components/ui/label";
import { ScrollArea } from "./components/ui/scroll-area";
import { Separator } from "./components/ui/separator";
import html2pdf from "html2pdf.js";

// Default values based on the original document
const defaultValues = {
  reference: "135556/ADD/NKT/FDD",
  objectDescription: "PARTAGE D'IMMEUBLE CLAIRE AIDA NDIAYE MARC MOUSSA NDIAYE LENA RITA CHRISTINE NDIAYE ET ABY YASMINA CATHERINE",
  notaireName: "AIDA DIAWARA DIAGNE",
  societeName: "MAÎTRES AMADOU MOUSTAPHA NDIAYE, AÏDA DIAWARA DIAGNE ET MAHAMADOU MACIRE DIALLO NOTAIRES ASSOCIÉS",
  chargeVille: "DAKAR VII",
  siegeAdresse: "83, BOULEVARD DE LA RÉPUBLIQUE",
  personnes: "Mesdames Claire Aïda NDIAYE, Léna Rita Christine NDIAYE, Aby Yasmina Catherine NDIAYE et Monsieur Moussa Marc NDIAYE",
  lotNumber: "n°B",
  titreFoncier: "n°1.708/R",
  superficie: "7.249 m²",
  beneficiaire: "Monsieur Moussa Marc NDIAYE",
  lieuDate: "Dakar",
  dateJour: "18",
  dateMois: "janvier",
  dateAnnee: "2013"
};

const DocumentEditor = () => {
  const [formData, setFormData] = useState(defaultValues);
  const documentRef = useRef(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setFormData(defaultValues);
  };

  const handleDownloadPDF = () => {
    const element = documentRef.current;
    const opt = {
      margin: 0,
      filename: `Attestation_${formData.beneficiaire.replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        letterRendering: true,
        logging: false
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-100" data-testid="document-editor">
      {/* Sidebar - Editor Panel */}
      <div className="w-full md:w-[380px] lg:w-[420px] h-full bg-slate-900 border-r border-slate-800 flex flex-col no-print">
        {/* Header */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-6 w-6 text-amber-500" />
            <h1 className="text-xl font-semibold text-slate-50 font-inter">NotaryDoc Editor</h1>
          </div>
          <p className="text-sm text-slate-400">Éditeur de documents notariaux</p>
        </div>

        {/* Scrollable Form */}
        <ScrollArea className="flex-1 custom-scrollbar">
          <div className="p-6 space-y-6">
            {/* Reference Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-amber-500 uppercase tracking-wider">Référence</h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-slate-300 text-xs">Numéro de référence</Label>
                  <Input
                    data-testid="input-reference"
                    value={formData.reference}
                    onChange={(e) => handleInputChange('reference', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <Label className="text-slate-300 text-xs">Objet</Label>
                  <Textarea
                    data-testid="input-object"
                    value={formData.objectDescription}
                    onChange={(e) => handleInputChange('objectDescription', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500 min-h-[80px]"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-slate-700" />

            {/* Notary Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-amber-500 uppercase tracking-wider">Notaire</h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-slate-300 text-xs">Nom du notaire</Label>
                  <Input
                    data-testid="input-notaire"
                    value={formData.notaireName}
                    onChange={(e) => handleInputChange('notaireName', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <Label className="text-slate-300 text-xs">Nom de la société</Label>
                  <Textarea
                    data-testid="input-societe"
                    value={formData.societeName}
                    onChange={(e) => handleInputChange('societeName', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500 min-h-[80px]"
                  />
                </div>
                <div>
                  <Label className="text-slate-300 text-xs">Charge (ville)</Label>
                  <Input
                    data-testid="input-charge"
                    value={formData.chargeVille}
                    onChange={(e) => handleInputChange('chargeVille', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <Label className="text-slate-300 text-xs">Siège social</Label>
                  <Input
                    data-testid="input-siege"
                    value={formData.siegeAdresse}
                    onChange={(e) => handleInputChange('siegeAdresse', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-slate-700" />

            {/* Content Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-amber-500 uppercase tracking-wider">Contenu</h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-slate-300 text-xs">Parties concernées</Label>
                  <Textarea
                    data-testid="input-personnes"
                    value={formData.personnes}
                    onChange={(e) => handleInputChange('personnes', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500 min-h-[100px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-slate-300 text-xs">Numéro du lot</Label>
                    <Input
                      data-testid="input-lot"
                      value={formData.lotNumber}
                      onChange={(e) => handleInputChange('lotNumber', e.target.value)}
                      className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300 text-xs">Titre Foncier</Label>
                    <Input
                      data-testid="input-titre"
                      value={formData.titreFoncier}
                      onChange={(e) => handleInputChange('titreFoncier', e.target.value)}
                      className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-slate-300 text-xs">Superficie</Label>
                  <Input
                    data-testid="input-superficie"
                    value={formData.superficie}
                    onChange={(e) => handleInputChange('superficie', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <Label className="text-slate-300 text-xs">Bénéficiaire</Label>
                  <Input
                    data-testid="input-beneficiaire"
                    value={formData.beneficiaire}
                    onChange={(e) => handleInputChange('beneficiaire', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-slate-700" />

            {/* Date Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-amber-500 uppercase tracking-wider">Date et lieu</h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-slate-300 text-xs">Lieu</Label>
                  <Input
                    data-testid="input-lieu"
                    value={formData.lieuDate}
                    onChange={(e) => handleInputChange('lieuDate', e.target.value)}
                    className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <Label className="text-slate-300 text-xs">Jour</Label>
                    <Input
                      data-testid="input-jour"
                      value={formData.dateJour}
                      onChange={(e) => handleInputChange('dateJour', e.target.value)}
                      className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300 text-xs">Mois</Label>
                    <Input
                      data-testid="input-mois"
                      value={formData.dateMois}
                      onChange={(e) => handleInputChange('dateMois', e.target.value)}
                      className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300 text-xs">Année</Label>
                    <Input
                      data-testid="input-annee"
                      value={formData.dateAnnee}
                      onChange={(e) => handleInputChange('dateAnnee', e.target.value)}
                      className="mt-1 bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-800 space-y-3">
          <Button
            data-testid="btn-download-pdf"
            onClick={handleDownloadPDF}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium"
          >
            <Download className="h-4 w-4 mr-2" />
            Télécharger en PDF
          </Button>
          <Button
            data-testid="btn-reset"
            onClick={handleReset}
            variant="outline"
            className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-100"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Réinitialiser
          </Button>
        </div>
      </div>

      {/* Main Content - Document Preview */}
      <div className="flex-1 h-full overflow-y-auto p-8 flex justify-center items-start bg-slate-200">
        <div 
          ref={documentRef} 
          className="paper-a4 p-[15mm] relative"
          data-testid="document-preview"
        >
          {/* Document Header */}
          <div className="flex justify-between items-start text-[10px] leading-tight mb-6">
            {/* Left Column - Office Info */}
            <div className="w-[30%]">
              <div className="border-2 border-blue-800 p-2 mb-2">
                <div className="text-center">
                  <div className="document-header-logo text-blue-800 font-bold text-lg tracking-[0.15em]">OFFICE</div>
                  <div className="document-header-logo text-blue-800 font-bold text-lg tracking-[0.08em]">NOTARIAL</div>
                </div>
              </div>
              <div className="text-[8px] text-gray-700 leading-relaxed">
                <p>83, Boulevard de la République</p>
                <p>Immeuble HORIZONS – 2<sup>ème</sup> Etage</p>
                <p>BP : 11045</p>
                <p>Code Postal : 15023 Dakar Peytavin</p>
                <p>DAKAR (SENEGAL)</p>
                <p className="mt-1">Téléphone : (+221) 33 849 40 40</p>
                <p>Télécopie : (+221) 33 822 32 33</p>
                <p>E-mail : amn@notaires.sn</p>
                <p className="mt-1">Office ouvert :</p>
                <p>De 8 h à 12 h 30</p>
                <p>Et de 14 h 30 à 18 h 30</p>
                <p>Fermé le Samedi</p>
                <p className="mt-2 font-semibold">Yacouba SIDIBE</p>
                <p className="italic">Principal Clerc</p>
                <p className="mt-1 font-semibold">Mahamadou Maciré DIALLO</p>
                <p className="italic">Notaire Assistant</p>
              </div>
            </div>

            {/* Center Column - Notary Names */}
            <div className="w-[35%] text-center">
              <div className="text-blue-800 font-semibold text-sm mb-1">Amadou Moustapha NDIAYE</div>
              <div className="text-blue-800 font-semibold text-sm mb-1">Aïda Diawara DIAGNE</div>
              <div className="italic text-blue-800 text-sm mb-4">Notaires Associés</div>
              
              <div className="text-[9px] text-left mt-6 leading-relaxed font-semibold text-blue-800">
                <p>{formData.objectDescription}</p>
                <p className="mt-1">{formData.reference}</p>
              </div>
            </div>

            {/* Right Column - Certification */}
            <div className="w-[28%] text-right text-[8px]">
              <p>Société Civile professionnelle</p>
              <p>titulaire d'un Office Notarial.</p>
              <p className="font-semibold mt-1">Certifiée ISO 9001 : 2000</p>
              <p className="text-blue-600 underline">www.afaq.afnor.org</p>
            </div>
          </div>

          {/* Attestation Title */}
          <div className="text-center my-8">
            <h1 className="attestation-title">Attestation</h1>
          </div>

          {/* Document Body */}
          <div className="font-garamond text-[12px] leading-relaxed text-justify px-4">
            <p className="mb-6 text-center font-semibold">
              JE SOUSSIGNÉE, MAÎTRE {formData.notaireName}, NOTAIRE MEMBRE DE LA SOCIÉTÉ CIVILE PROFESSIONNELLE DÉNOMMÉE « {formData.societeName} », TITULAIRE DE LA CHARGE DE {formData.chargeVille}, AYANT SON SIÈGE SOCIAL À DAKAR, {formData.siegeAdresse},
            </p>

            <p className="text-center font-bold mb-6">REÇOIS CE JOUR LA DÉCLARATION SOLENNELLE DE  :</p>

            <p className="mb-6 indent-8">
  MONSIEUR JEAN BENOIT FAYE, né le [DATE DE NAISSANCE] à [LIEU DE NAISSANCE], de nationalité sénégalaise, titulaire de la Carte Nationale d’Identité n° [NUMÉRO CNI], demeurant et domicilié à [TON ADRESSE À DAKAR], profession : Transporteur Routier.
  <br /><br />
  LEQUEL A DÉCLARÉ SOUS SERMENT ET EN SA PURE CONSCIENCE CE QUI SUIT :
  <br /><br />
  1. SUR L’ABSENCE DU TERRITOIRE : Qu’au cours de la période allant du [DATE DÉBUT JANVIER 2026] au [DATE FIN JANVIER 2026], le comparant se trouvait physiquement hors de la ville de Dakar, plus précisément en République du Mali (axe Bamako-Kayes), pour des raisons professionnelles impérieuses liées à l’immobilisation technique de son véhicule de transport (Camion immatriculé [NUMÉRO PLAQUE]).
  <br /><br />
  2. SUR LE RECOURS À UN TIERS : Que se trouvant dans l’impossibilité matérielle de se rendre à son agence bancaire sise à Dakar pour obtenir les justificatifs financiers requis pour sa demande de visa canadien, le comparant a mandaté un tiers intermédiaire (dénommé dans la plainte jointe au dossier) pour effectuer cette démarche administrative en son nom.
  <br /><br />
  3. SUR LA MÉCONNAISSANCE DU FAUX : Que le comparant affirme n’avoir eu aucune connaissance du caractère apocryphe ou falsifié du relevé bancaire de la Banque Islamique du Sénégal (BIS) qui lui a été transmis par ledit intermédiaire via messagerie électronique. Qu’il a utilisé ce document de bonne foi, croyant en son authenticité, et n’a jamais eu l’intention de commettre une fausse déclaration ou de tromper les autorités canadiennes.
  <br /><br />
  4. SUR LES POURSUITES ENGAGÉES : Qu’ayant découvert la supercherie suite à la notification d’IRCC, le comparant a immédiatement instruit une procédure judiciaire (plainte contre X) pour escroquerie et faux, dont copie est annexée aux présentes.
  <br /><br />
  EN FOI DE QUOI, J’AI DÉLIVRÉ LA PRÉSENTE ATTESTATION NOTARIÉE À MONSIEUR JEAN BENOIT FAYE, APRÈS LECTURE FAITE ET SIGNATURE DU COMPARANT, POUR SERVIR ET VALOIR CE QUE DE DROIT DEVANT LES AUTORITÉS D’IMMIGRATION CANADIENNES.
</p>


            <p className="mb-8 indent-8">
              En foi de quoi, je délivre la présente attestation à {formData.beneficiaire}, pour servir et valoir ce que de droit.
            </p>

            {/* Signature Section */}
            <div className="mt-12">
              <p className="italic">Fait à {formData.lieuDate},</p>
              <p className="italic mb-8">Le {formData.dateJour} {formData.dateMois} {formData.dateAnnee}</p>
              
              <p className="font-semibold">Le Notaire</p>
              
              {/* Empty space for signature */}
              <div className="h-24 flex items-end justify-end pr-8">
                {/* Signature and stamp area left empty for manual signing */}
              </div>
            </div>
          </div>

          {/* Footer - Network Info */}
          <div className="absolute bottom-4 left-4 right-4 border-t border-blue-800 pt-3">
            <div className="flex justify-between items-end text-[6px] text-gray-600">
              <div className="flex items-center gap-2">
                <div className="border border-gray-400 p-1 text-center text-[5px] leading-tight">
                  <div className="font-bold">GROUPE</div>
                  <div className="font-bold">MONASSIER</div>
                  <div className="text-[4px]">FRANCE</div>
                </div>
              </div>
              <div className="flex-1 mx-4 text-center">
                <p className="font-semibold text-blue-800 text-[7px] mb-1">Réseau Notarial</p>
                <p className="leading-tight">
                  □ Andrésy □ Arras □ Avallon – Bourgogne □ Bordeaux □ Bourg en Bresse □ Cholet □ Dinard □ Epinal □ Fort-de-France □ Gardanne (Marseille) □ Joué lès Tours □ La Ferté Bernard (Le Mans) □ Le Puy en Velay □ Lille □ Montpellier □ Nantes □ Nérac (Agen) □ Paris □ Pau □ Reims □ Rennes □ Rodez □ Saint Priest (Lyon) □ Toulouse □ Trans en Provence □ Troyes □ Uzès □ Correspondants étrangers : Algérie, Allemagne, Belgique, Cameroun, Canada, Côte d'Ivoire, Danemark, Espagne, Grande Bretagne, Israël, Jersey, Luxembourg, Pays-Bas, Sénégal, Suisse, Togo.
                </p>
              </div>
              <div className="text-right">
                <p className="text-blue-600 underline text-[7px]">http://www.groupe.monassier.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DocumentEditor />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
