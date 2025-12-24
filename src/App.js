import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Users, Shield, Database, AlertTriangle, CheckCircle, FileText } from 'lucide-react';
import './App.css';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Gouvernance de Projet Institutionnel",
      subtitle: "Structurer avant d'agir : La clé du succès des grands projets",
      icon: <Users className="w-16 h-16 text-blue-600" />,
      content: (
        <div className="space-y-6 text-center">
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-lg text-gray-700">
              Quand un projet implique plusieurs décideurs et touche des enjeux critiques de gouvernance, de risques et de gestion des données, la structuration préalable n'est plus une option mais une nécessité stratégique.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Les Acteurs Clés",
      subtitle: "Comprendre les rôles et responsabilités",
      icon: <Users className="w-12 h-12 text-blue-600" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-lg">
            <h4 className="font-bold text-blue-900 mb-2">DSI - Directeur des Systèmes d'Information</h4>
            <p className="text-sm text-gray-700">Responsable de l'infrastructure IT, des applications et de la stratégie technologique de l'organisation.</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-lg">
            <h4 className="font-bold text-green-900 mb-2">DPO - Délégué à la Protection des Données</h4>
            <p className="text-sm text-gray-700">Veille à la conformité RGPD et au respect de la vie privée dans tous les traitements de données.</p>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-lg">
            <h4 className="font-bold text-red-900 mb-2">RSSI - Responsable Sécurité SI</h4>
            <p className="text-sm text-gray-700">Gardien de la cybersécurité, définit les politiques de sécurité et protège contre les menaces.</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-lg">
            <h4 className="font-bold text-purple-900 mb-2">Direction Générale</h4>
            <p className="text-sm text-gray-700">Se concentre sur le ROI (Retour sur Investissement) et l'alignement stratégique du projet.</p>
          </div>
        </div>
      )
    },
    {
      title: "RGPD : Le Cadre Légal",
      subtitle: "Règlement Général sur la Protection des Données",
      icon: <Shield className="w-12 h-12 text-green-600" />,
      content: (
        <div className="space-y-4">
          <div className="bg-green-50 p-5 rounded-lg">
            <p className="text-gray-700 mb-4">
              Loi européenne en vigueur depuis 2018 qui encadre la collecte, le traitement et la conservation des données personnelles.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-white p-4 rounded shadow-sm">
                <h5 className="font-semibold text-green-800 mb-2">Droits des citoyens</h5>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Droit d'accès</li>
                  <li>• Droit de rectification</li>
                  <li>• Droit à l'effacement</li>
                  <li>• Droit à la portabilité</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded shadow-sm">
                <h5 className="font-semibold text-green-800 mb-2">Obligations organisations</h5>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Consentement explicite</li>
                  <li>• Sécurité des données</li>
                  <li>• Notification violations</li>
                  <li>• Privacy by design</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Pourquoi Notion, Jira, Confluence ?",
      subtitle: "Au-delà de simples outils collaboratifs",
      icon: <FileText className="w-12 h-12 text-indigo-600" />,
      content: (
        <div className="space-y-4">
          <div className="bg-indigo-50 p-5 rounded-lg">
            <h4 className="font-semibold text-indigo-900 mb-3">1. Vision Globale Unifiée</h4>
            <p className="text-gray-700 text-sm">Chaque décideur a sa perspective. Ces outils créent un référentiel unique où tous voient l'ensemble et comprennent les interdépendances.</p>
          </div>
          <div className="bg-blue-50 p-5 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3">2. Traçabilité des Décisions</h4>
            <p className="text-gray-700 text-sm">Documentation de chaque décision et arbitrage, créant une piste d'audit indispensable pour les contrôles et litiges.</p>
          </div>
          <div className="bg-purple-50 p-5 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3">3. Gestion des Risques en Temps Réel</h4>
            <p className="text-gray-700 text-sm">Cartographie, suivi et mitigation collaborative des risques avec responsables identifiés.</p>
          </div>
          <div className="bg-pink-50 p-5 rounded-lg">
            <h4 className="font-semibold text-pink-900 mb-3">4. Gouvernance Structurée</h4>
            <p className="text-gray-700 text-sm">Formalisation claire : qui décide quoi, circuits de validation, instances de pilotage.</p>
          </div>
        </div>
      )
    },
    {
      title: "Feuille de Route - Phase 1",
      subtitle: "Cadrage et Gouvernance (Semaines 1-2)",
      icon: <CheckCircle className="w-12 h-12 text-blue-600" />,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50 p-5 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3">Structure de Gouvernance</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Cartographier tous les décideurs et parties prenantes (RACI détaillé)</li>
              <li>✓ Définir les instances de décision : comité pilotage, technique, risques</li>
              <li>✓ Établir les circuits de validation et seuils de décision</li>
              <li>✓ Documenter rôles et responsabilités</li>
            </ul>
          </div>
          <div className="bg-indigo-50 p-5 rounded-lg">
            <h4 className="font-semibold text-indigo-900 mb-3">Cadre Décisionnel</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Processus d'escalade des décisions</li>
              <li>✓ Critères de priorisation des demandes</li>
              <li>✓ Mécanismes d'arbitrage en cas de désaccord</li>
              <li>✓ Calendrier des instances de gouvernance</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Feuille de Route - Phase 2",
      subtitle: "Analyse Risques & Sécurité (Semaines 3-4)",
      icon: <AlertTriangle className="w-12 h-12 text-red-600" />,
      content: (
        <div className="space-y-4">
          <div className="bg-red-50 p-5 rounded-lg">
            <h4 className="font-semibold text-red-900 mb-3">Cartographie des Risques</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Identifier tous les risques : techniques, juridiques, organisationnels, financiers</li>
              <li>✓ Évaluer chaque risque (probabilité × impact)</li>
              <li>✓ Définir plans de mitigation et responsables</li>
              <li>✓ Établir indicateurs d'alerte précoce</li>
            </ul>
          </div>
          <div className="bg-orange-50 p-5 rounded-lg">
            <h4 className="font-semibold text-orange-900 mb-3">Cadre de Sécurité</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Classifier les données (publiques, internes, confidentielles, sensibles)</li>
              <li>✓ Identifier exigences réglementaires (RGPD, sectorielles)</li>
              <li>✓ Définir mesures de sécurité obligatoires</li>
              <li>✓ Planifier analyse d'impact (AIPD si nécessaire)</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Feuille de Route - Phase 3",
      subtitle: "Gestion Données & Conformité (Semaines 5-6)",
      icon: <Database className="w-12 h-12 text-green-600" />,
      content: (
        <div className="space-y-4">
          <div className="bg-green-50 p-5 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-3">Architecture des Données</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Cartographier flux de données (origine, traitement, destination)</li>
              <li>✓ Identifier bases légales pour chaque traitement</li>
              <li>✓ Définir durées de conservation</li>
              <li>✓ Établir droits d'accès et habilitations</li>
            </ul>
          </div>
          <div className="bg-teal-50 p-5 rounded-lg">
            <h4 className="font-semibold text-teal-900 mb-3">Conformité & Privacy by Design</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Documenter mesures de protection des données</li>
              <li>✓ Prévoir mécanismes d'exercice des droits</li>
              <li>✓ Définir procédures en cas de violation</li>
              <li>✓ Impliquer le DPO dès cette phase</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Feuille de Route - Phase 4",
      subtitle: "Faisabilité & Pré-requis (Semaines 7-8)",
      icon: <CheckCircle className="w-12 h-12 text-purple-600" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-3 text-sm">Faisabilité Technique</h4>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Inventaire infrastructure</li>
              <li>• Identification gaps</li>
              <li>• Évaluation dépendances</li>
              <li>• Architecture cible</li>
            </ul>
          </div>
          <div className="bg-pink-50 p-4 rounded-lg">
            <h4 className="font-semibold text-pink-900 mb-3 text-sm">Faisabilité Organisationnelle</h4>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Disponibilité ressources</li>
              <li>• Besoins compétences</li>
              <li>• Appétence changement</li>
              <li>• Plan accompagnement</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-3 text-sm">Faisabilité Budgétaire</h4>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Estimation coûts complets</li>
              <li>• Sources financement</li>
              <li>• Business case avec ROI</li>
              <li>• Budget contingence (20%)</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Feuille de Route - Phase 5",
      subtitle: "Validation & Go/No-Go (Semaine 9)",
      icon: <CheckCircle className="w-12 h-12 text-green-600" />,
      content: (
        <div className="space-y-4">
          <div className="bg-green-50 p-6 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-4">Synthèse Décisionnelle</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-700">Consolider tous les éléments dans un document de cadrage</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-700">Présenter la synthèse aux instances de gouvernance</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-700">Obtenir les validations formelles</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-700">Décision go/no-go argumentée et documentée</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Structure Notion Recommandée",
      subtitle: "Organisation optimale de votre espace de travail",
      icon: <FileText className="w-12 h-12 text-indigo-600" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">🏛️ Gouvernance</h4>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>• Organigramme décisionnel</li>
              <li>• RACI détaillé</li>
              <li>• Calendrier instances</li>
              <li>• Registre décisions</li>
            </ul>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <h4 className="font-semibold text-red-900 mb-2">⚠️ Risques & Sécurité</h4>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>• Registre des risques</li>
              <li>• Plans de mitigation</li>
              <li>• Incidents et traitement</li>
              <li>• Analyses de sécurité</li>
            </ul>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">📊 Données & Conformité</h4>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>• Cartographie traitements</li>
              <li>• Registre des données</li>
              <li>• Mesures conformité RGPD</li>
              <li>• Documentation DPO</li>
            </ul>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">✅ Faisabilité & Pré-requis</h4>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>• Études de faisabilité</li>
              <li>• Gap analysis</li>
              <li>• Dépendances techniques</li>
              <li>• Business case</li>
            </ul>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg md:col-span-2">
            <h4 className="font-semibold text-indigo-900 mb-2">📋 Suivi & Pilotage</h4>
            <ul className="text-xs text-gray-700 space-y-1">
              <li>• Indicateurs clés (KPI)</li>
              <li>• Tableaux de bord</li>
              <li>• Points d'avancement</li>
              <li>• Livrables et jalons</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Bénéfices Concrets",
      subtitle: "Les gains de cette approche structurée",
      icon: <CheckCircle className="w-12 h-12 text-green-600" />,
      content: (
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border-l-4 border-green-500">
            <h4 className="font-semibold text-green-900 mb-2">🔒 Sécuriser les décisions</h4>
            <p className="text-sm text-gray-700">Documentation complète de tous les éléments et contexte décisionnel</p>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-2">🎯 Éviter les mauvaises surprises</h4>
            <p className="text-sm text-gray-700">Anticipation et mitigation des risques dès le départ</p>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-semibold text-purple-900 mb-2">⚡ Accélérer le projet</h4>
            <p className="text-sm text-gray-700">Bases solides qui permettent une exécution fluide</p>
          </div>
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg border-l-4 border-orange-500">
            <h4 className="font-semibold text-orange-900 mb-2">📝 Faciliter les audits</h4>
            <p className="text-sm text-gray-700">Traçabilité complète et documentation exemplaire</p>
          </div>
          <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-4 rounded-lg border-l-4 border-indigo-500">
            <h4 className="font-semibold text-indigo-900 mb-2">💼 Rassurer les décideurs</h4>
            <p className="text-sm text-gray-700">Démonstration claire de la maîtrise du projet</p>
          </div>
          <div className="bg-gradient-to-r from-pink-50 to-pink-100 p-4 rounded-lg border-l-4 border-pink-500">
            <h4 className="font-semibold text-pink-900 mb-2">💰 Justifier les budgets</h4>
            <p className="text-sm text-gray-700">Arguments factuels et ROI démontré</p>
          </div>
        </div>
      )
    },
    {
      title: "Conclusion",
      subtitle: "L'investissement qui paye",
      icon: <CheckCircle className="w-12 h-12 text-blue-600" />,
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-lg">
            <p className="text-lg text-gray-800 leading-relaxed">
              Dans les projets institutionnels, le temps investi en amont dans cette structuration se récupère largement par la suite en évitant les blocages, les refactorisations et les crises.
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-lg">
            <p className="text-base text-gray-800 font-semibold text-center">
              C'est particulièrement vrai quand les enjeux de gouvernance, de risques et de données sont au cœur du projet.
            </p>
          </div>
          <div className="text-center mt-8">
            <p className="text-2xl font-bold text-blue-900">Structurer avant d'agir</p>
            <p className="text-lg text-gray-600 mt-2">La clé du succès des projets institutionnels</p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 md:p-8">
            <div className="flex items-center justify-center mb-4">
              {currentSlideData.icon}
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-center mb-2">
              {currentSlideData.title}
            </h1>
            <p className="text-lg md:text-xl text-center text-blue-100">
              {currentSlideData.subtitle}
            </p>
          </div>

          <div className="p-6 md:p-10 min-h-[400px]">
            {currentSlideData.content}
          </div>

          <div className="bg-gray-50 p-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Précédent</span>
              </button>

              <div className="flex items-center space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentSlide
                        ? 'bg-blue-600 w-8'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <span>Suivant</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center mt-4 text-sm text-gray-500">
              Slide {currentSlide + 1} sur {slides.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Presentation;