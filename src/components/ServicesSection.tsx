import { useState, useRef } from 'react';
import { Calendar, Heart, CheckCircle, Sparkles, Cross, Church, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { motion, useScroll, useTransform } from 'motion/react';
import { StainedGlassPattern, Rosace, ParallaxDecoration } from './shared/ChurchDecorations';

export function ServicesSection() {
  const [massDialogOpen, setMassDialogOpen] = useState(false);
  const [donationDialogOpen, setDonationDialogOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleMassRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setMassDialogOpen(false);
      setSubmitted(false);
    }, 2000);
  };

  const handleDonation = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setDonationDialogOpen(false);
      setSubmitted(false);
    }, 2000);
  };

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-white via-[#f8fbfd] to-white relative overflow-hidden">
      {/* Vitraux pattern */}
      <StainedGlassPattern />
      
      {/* Rosaces décoratives avec parallax */}
      <ParallaxDecoration speed={0.5} className="absolute top-20 left-10 opacity-[0.03]">
        <Rosace className="w-40 h-40 text-[#2596be]" />
      </ParallaxDecoration>
      
      <ParallaxDecoration speed={0.4} className="absolute bottom-20 right-10 opacity-[0.03]">
        <Rosace className="w-32 h-32 text-[#62b3d1]" />
      </ParallaxDecoration>

      {/* Rayons lumineux */}
      <motion.div
        className="absolute top-0 left-1/3 w-24 h-full bg-gradient-to-b from-[#2596be]/5 to-transparent"
        style={{ y }}
        animate={{
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2596be]/10 to-[#62b3d1]/10 border border-[#2596be]/20 rounded-full text-[#2596be] mb-6 text-lg"
            whileHover={{ scale: 1.05 }}
          >
            <Church className="w-5 h-5" />
            <span>Nos Services</span>
            <Sparkles className="w-5 h-5" />
          </motion.div>
          
          <h2 className="text-4xl lg:text-6xl text-gray-900 mb-4">
            Comment pouvons-nous{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2596be] to-[#62b3d1]">
              vous servir
            </span>
            <motion.span
              className="inline-block ml-2"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              ?
            </motion.span>
          </h2>
          
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Nous sommes là pour vous accompagner dans votre cheminement spirituel
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Mass Request Card */}
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            {/* Halo lumineux */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#2596be]/30 to-[#1e7a9e]/30 rounded-3xl blur-xl"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-br from-[#2596be] to-[#1e7a9e] rounded-2xl shadow-2xl" />
            <div className="relative bg-white rounded-2xl p-8 m-1 space-y-4">
              {/* Icône avec animation */}
              <motion.div 
                className="w-20 h-20 bg-gradient-to-br from-[#2596be]/10 to-[#62b3d1]/10 rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden group"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#2596be]/20 to-transparent"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <Calendar className="w-10 h-10 text-[#2596be] relative z-10" />
                <Cross className="w-4 h-4 text-[#2596be] absolute top-2 right-2 opacity-30" />
              </motion.div>
              
              <h3 className="text-3xl text-gray-900 flex items-center gap-2">
                Demande de Messe
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Cross className="w-6 h-6 text-[#2596be]" />
                </motion.span>
              </h3>
              
              <p className="text-gray-600 leading-relaxed text-lg">
                Faites célébrer une messe pour vos intentions particulières, vos défunts ou vos actions de grâce.
              </p>
              
              <Button 
                onClick={() => setMassDialogOpen(true)}
                className="w-full bg-gradient-to-r from-[#2596be] to-[#1e7a9e] hover:from-[#1e7a9e] hover:to-[#2596be] text-white shadow-lg shadow-[#2596be]/30 group"
              >
                <span>Faire une demande</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </Button>
            </div>
          </motion.div>

          {/* Donation Card */}
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            {/* Halo lumineux */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#1e7a9e]/30 to-[#2596be]/30 rounded-3xl blur-xl"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-br from-[#1e7a9e] to-[#2596be] rounded-2xl shadow-2xl" />
            <div className="relative bg-white rounded-2xl p-8 m-1 space-y-4">
              {/* Icône avec animation */}
              <motion.div 
                className="w-20 h-20 bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden"
                whileHover={{ scale: 1.1, rotate: -5 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-red-100/50 to-transparent"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <Heart className="w-10 h-10 text-red-500 relative z-10" />
                <Gift className="w-4 h-4 text-red-400 absolute top-2 right-2 opacity-30" />
              </motion.div>
              
              <h3 className="text-3xl text-gray-900 flex items-center gap-2">
                Faire un Don
                <motion.span
                  animate={{ 
                    scale: [1, 1.3, 1],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                </motion.span>
              </h3>
              
              <p className="text-gray-600 leading-relaxed text-lg">
                Soutenez les œuvres de l'archidiocèse et contribuez au rayonnement de l'Évangile dans notre communauté.
              </p>
              
              <Button 
                onClick={() => setDonationDialogOpen(true)}
                className="w-full bg-gradient-to-r from-[#2596be] to-[#1e7a9e] hover:from-[#1e7a9e] hover:to-[#2596be] text-white shadow-lg shadow-[#2596be]/30 group"
              >
                <span>Faire un don</span>
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ❤
                </motion.span>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mass Request Dialog */}
      <Dialog open={massDialogOpen} onOpenChange={setMassDialogOpen}>
        <DialogContent className="max-w-md">
          {submitted ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-[#2596be] text-center">Demande envoyée !</DialogTitle>
                <DialogDescription className="text-center">Nous vous contactons bientôt pour confirmer.</DialogDescription>
              </DialogHeader>
              <div className="text-center py-4">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              </div>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-[#2596be]">Demande de Messe</DialogTitle>
                <DialogDescription className="text-lg">Remplissez le formulaire ci-dessous pour faire une demande de messe.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleMassRequest} className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-lg">Nom complet *</Label>
                  <Input id="name" required placeholder="Votre nom" className="text-lg" />
                </div>
                <div>
                  <Label htmlFor="email" className="text-lg">Email *</Label>
                  <Input id="email" type="email" required placeholder="votre@email.com" className="text-lg" />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-lg">Téléphone *</Label>
                  <Input id="phone" type="tel" required placeholder="+229..." className="text-lg" />
                </div>
                <div>
                  <Label htmlFor="intention" className="text-lg">Type de messe *</Label>
                  <Select required>
                    <SelectTrigger className="text-lg">
                      <SelectValue placeholder="Sélectionnez" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="defunt" className="text-lg">Messe pour un défunt</SelectItem>
                      <SelectItem value="action-grace" className="text-lg">Action de grâce</SelectItem>
                      <SelectItem value="intention" className="text-lg">Intention particulière</SelectItem>
                      <SelectItem value="anniversaire" className="text-lg">Anniversaire</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="details" className="text-lg">Détails de l'intention *</Label>
                  <Textarea 
                    id="details" 
                    required 
                    placeholder="Précisez votre intention..."
                    rows={3}
                    className="text-lg"
                  />
                </div>
                <div>
                  <Label htmlFor="date" className="text-lg">Date souhaitée</Label>
                  <Input id="date" type="date" className="text-lg" />
                </div>
                <Button type="submit" className="w-full bg-[#2596be] hover:bg-[#1e7a9e] text-lg py-6">
                  Envoyer la demande
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Donation Dialog */}
      <Dialog open={donationDialogOpen} onOpenChange={setDonationDialogOpen}>
        <DialogContent className="max-w-md">
          {submitted ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-[#2596be] text-center">Merci pour votre générosité !</DialogTitle>
                <DialogDescription className="text-center">Votre don sera utilisé pour l'œuvre de Dieu.</DialogDescription>
              </DialogHeader>
              <div className="text-center py-4">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              </div>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-[#2596be]">Faire un Don</DialogTitle>
                <DialogDescription className="text-lg">Soutenez l'Archidiocèse de Cotonou par votre générosité.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleDonation} className="space-y-4">
                <div>
                  <Label htmlFor="donor-name" className="text-lg">Nom complet *</Label>
                  <Input id="donor-name" required placeholder="Votre nom" className="text-lg" />
                </div>
                <div>
                  <Label htmlFor="donor-email" className="text-lg">Email *</Label>
                  <Input id="donor-email" type="email" required placeholder="votre@email.com" className="text-lg" />
                </div>
                <div>
                  <Label htmlFor="amount" className="text-lg">Montant (FCFA) *</Label>
                  <Input 
                    id="amount" 
                    type="number" 
                    required 
                    placeholder="Ex: 5000"
                    min="100"
                    className="text-lg"
                  />
                </div>
                <div>
                  <Label htmlFor="purpose" className="text-lg">Destination du don *</Label>
                  <Select required>
                    <SelectTrigger className="text-lg">
                      <SelectValue placeholder="Sélectionnez" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general" className="text-lg">Don général</SelectItem>
                      <SelectItem value="pauvres" className="text-lg">Œuvres caritatives</SelectItem>
                      <SelectItem value="construction" className="text-lg">Construction d'églises</SelectItem>
                      <SelectItem value="formation" className="text-lg">Formation des séminaristes</SelectItem>
                      <SelectItem value="missions" className="text-lg">Missions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="payment" className="text-lg">Mode de paiement</Label>
                  <Select>
                    <SelectTrigger className="text-lg">
                      <SelectValue placeholder="Sélectionnez" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mtn" className="text-lg">MTN Mobile Money</SelectItem>
                      <SelectItem value="moov" className="text-lg">Moov Money</SelectItem>
                      <SelectItem value="bank" className="text-lg">Virement bancaire</SelectItem>
                      <SelectItem value="cash" className="text-lg">En espèces (à la paroisse)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="bg-[#e8f4f8] p-4 rounded-lg text-base text-gray-700">
                  <p className="mb-2">ℹ️ Informations de paiement :</p>
                  <p>Les coordonnées de paiement vous seront envoyées par email après validation.</p>
                </div>
                <Button type="submit" className="w-full bg-[#2596be] hover:bg-[#1e7a9e] text-lg py-6">
                  Confirmer le don
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
