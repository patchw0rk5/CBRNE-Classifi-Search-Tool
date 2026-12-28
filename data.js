// Regulatory list library. One block per list.
// Entry line format:  Name [synonym; synonym] {CAS; CAS} // note
// "## Heading" sets the classification for the lines below it.
// To update a list: edit its lines, then update `checked` and `source`.
// Date the library data was last changed. Update it whenever any list in this file is edited.
window.LIBRARY_UPDATED = "2026-12-28";

window.LISTS = [
{
  id: "spf-ep",
  short: "SPF",
  tag: "Explosive precursors",
  name: "SPF Explosive Precursors",
  law: "Guns, Explosives and Weapons Control Act 2021 (GEWCA), explosive precursors",
  authority: "Singapore Police Force (PLRD)",
  source: "https://www.police.gov.sg/business-e-services/apply-for-explosive-precursor-licence",
  checked: "2026-12-14",
  coverage: "Complete",
  data: `
## Explosive precursor (GEWCA) | EP
Ammonium nitrate [AN] {6484-52-2} // incl. mixtures; excl. aqueous solutions <60% w/w and solid mixtures with AN-derived nitrogen <28% w/w
Ammonium perchlorate {7790-98-9}
Barium nitrate {10022-31-8} // excl. preparations/solutions <10% w/w
Guanidine nitrate {506-93-4}
Hydrogen peroxide [HTP] {7722-84-1} // excl. preparations/solutions <=20% w/w
Potassium chlorate {3811-04-9}
Potassium nitrate [saltpetre; saltpeter] {7757-79-1} // excl. <5% w/w potassium nitrate (or K + Na nitrate combined)
Potassium nitrite {7758-09-0} // excl. aqueous solutions <5% w/w
Potassium perchlorate {7778-74-7}
Sodium chlorate {7775-09-9}
Sodium nitrate [Chile saltpetre] {7631-99-4} // excl. <5% w/w sodium nitrate (or Na + K nitrate combined)
Sodium nitrite {7632-00-0} // excl. aqueous solutions <5% w/w
Sodium perchlorate {7601-89-0}
Perchloric acid {7601-90-3}
Tetranitromethane [TNM] {509-14-8}
`},
{
  id: "atf",
  short: "ATF",
  tag: "US explosives",
  name: "US ATF List of Explosive Materials",
  law: "18 U.S.C. 841(d) / 27 CFR 555.23, Annual List of Explosive Materials (Federal Register)",
  authority: "US Bureau of Alcohol, Tobacco, Firearms and Explosives",
  source: "https://www.govinfo.gov/content/pkg/FR-2025-06-13/html/2025-10659.htm",
  checked: "2026-12-14",
  coverage: "Complete (2025 list; ATF states the 2026 list is unchanged). ATF says the list is not all-inclusive.",
  data: `
## Explosive material | EM
Acetylides of heavy metals
Aluminum containing polymeric propellant
Aluminum ophorite explosive
Amatex
Amatol
Ammonal
Ammonium nitrate explosive mixtures (cap sensitive)
Ammonium perchlorate having particle size less than 15 microns
Ammonium perchlorate explosive mixtures (excluding ammonium perchlorate composite propellant (APCP))
Ammonium picrate [picrate of ammonia; Explosive D]
Ammonium salt lattice with isomorphously substituted inorganic salts
Aromatic nitro-compound explosive mixtures
Azide explosives
Baranol
Baratol
BEAF [1,2-bis(2,2-difluoro-2-nitroacetoxyethane)]
Black powder [gunpowder]
Black powder based explosive mixtures
Black powder substitutes
Blasting caps
Blasting gelatin
Blasting powder
BTNEC [bis(trinitroethyl) carbonate]
BTNEN [bis(trinitroethyl) nitramine]
BTTN [1,2,4-butanetriol trinitrate]
Bulk salutes
Butyl tetryl
Calcium nitrate explosive mixture
Cellulose hexanitrate explosive mixture
Chlorate explosive mixtures
Composition A and variations
Composition B and variations
Composition C and variations [C-4; C4]
Copper acetylide
Cyanuric triazide
Cyclonite [RDX]
Cyclotetramethylenetetranitramine [HMX]
Cyclotol
Cyclotrimethylenetrinitramine [RDX]
DATB [diaminotrinitrobenzene]
DDNP [diazodinitrophenol]
DEGDN [diethyleneglycol dinitrate]
Detonating cord
Detonators
Dimethylol dimethyl methane dinitrate composition
Dinitroethyleneurea
Dinitroglycerine [glycerol dinitrate]
Dinitrophenol
Dinitrophenolates
Dinitrophenyl hydrazine
Dinitroresorcinol
Dinitrotoluene-sodium nitrate explosive mixtures
DIPAM [dipicramide; diaminohexanitrobiphenyl]
Dipicryl sulfide [hexanitrodiphenyl sulfide]
Dipicryl sulfone
Dipicrylamine
Display fireworks
DNPA [2,2-dinitropropyl acrylate]
DNPD [dinitropentano nitrile]
Dynamite
EDDN [ethylene diamine dinitrate]
EDNA [ethylenedinitramine]
Ednatol
EDNP [ethyl 4,4-dinitropentanoate]
EGDN [ethylene glycol dinitrate]
Erythritol tetranitrate explosives [ETN]
Esters of nitro-substituted alcohols
Ethyl-tetryl
Explosive conitrates
Explosive gelatins
Explosive liquids
Explosive mixtures containing oxygen-releasing inorganic salts and hydrocarbons
Explosive mixtures containing oxygen-releasing inorganic salts and nitro bodies
Explosive mixtures containing oxygen-releasing inorganic salts and water insoluble fuels
Explosive mixtures containing oxygen-releasing inorganic salts and water soluble fuels
Explosive mixtures containing sensitized nitromethane
Explosive mixtures containing tetranitromethane (nitroform)
Explosive nitro compounds of aromatic hydrocarbons
Explosive organic nitrate mixtures
Explosive powders
Flash powder
Fulminate of mercury
Fulminate of silver
Fulminating gold
Fulminating mercury
Fulminating platinum
Fulminating silver
Gelatinized nitrocellulose
Gem-dinitro aliphatic explosive mixtures
Guanyl nitrosamino guanyl tetrazene
Guanyl nitrosamino guanylidene hydrazine
Guncotton
Heavy metal azides
Hexanite
Hexanitrodiphenylamine
Hexanitrostilbene [HNS]
Hexogen [RDX]
Hexogene or octogene and a nitrated N-methylaniline
Hexolites
HMTD [hexamethylenetriperoxidediamine]
HMX [cyclo-1,3,5,7-tetramethylene 2,4,6,8-tetranitramine; Octogen]
Hydrazinium nitrate/hydrazine/aluminum explosive system
Hydrazoic acid
Igniter cord
Igniters
Initiating tube systems
KDNBF [potassium dinitrobenzo-furoxane]
Lead azide
Lead mannite
Lead mononitroresorcinate
Lead picrate
Lead salts, explosive
Lead styphnate [styphnate of lead; lead trinitroresorcinate]
Liquid nitrated polyol and trimethylolethane
Liquid oxygen explosives
Magnesium ophorite explosives
Mannitol hexanitrate
MDNP [methyl 4,4-dinitropentanoate]
MEAN [monoethanolamine nitrate]
Mercuric fulminate
Mercury oxalate
Mercury tartrate
Metriol trinitrate
Minol-2 [40% TNT, 40% ammonium nitrate, 20% aluminum]
MMAN [monomethylamine nitrate; methylamine nitrate]
Mononitrotoluene-nitroglycerin mixture
Monopropellants
NIBTN [nitroisobutametriol trinitrate]
Nitrate explosive mixtures
Nitrate sensitized with gelled nitroparaffin
Nitrated carbohydrate explosive
Nitrated glucoside explosive
Nitrated polyhydric alcohol explosives
Nitric acid and a nitro aromatic compound explosive
Nitric acid and carboxylic fuel explosive
Nitric acid explosive mixtures
Nitro aromatic explosive mixtures
Nitro compounds of furane explosive mixtures
Nitrocellulose explosive
Nitroderivative of urea explosive mixture
Nitrogelatin explosive
Nitrogen trichloride
Nitrogen tri-iodide [nitrogen triiodide]
Nitroglycerine [NG; RNG; nitro; glyceryl trinitrate; trinitroglycerine; nitroglycerin]
Nitroglycide
Nitroglycol [ethylene glycol dinitrate; EGDN]
Nitroguanidine explosives
Nitronium perchlorate propellant mixtures
Nitroparaffins Explosive Grade and ammonium nitrate mixtures
Nitrostarch
Nitro-substituted carboxylic acids
Nitrotriazolone [3-nitro-1,2,4-triazol-5-one; NTO]
Nitrourea
Octogen [HMX]
Octol [75 percent HMX, 25 percent TNT]
Organic amine nitrates
Organic nitramines
PBX [plastic bonded explosives]
Pellet powder
Penthrinite composition
Pentolite
Perchlorate explosive mixtures
Peroxide based explosive mixtures
PETN [nitropentaerythrite; pentaerythrite tetranitrate; pentaerythritol tetranitrate]
Picramic acid and its salts
Picramide
Picrate explosives
Picrate of potassium explosive mixtures
Picratol
Picric acid (manufactured as an explosive)
Picryl chloride
Picryl fluoride
PLX [95% nitromethane, 5% ethylenediamine]
Polynitro aliphatic compounds
Polyolpolynitrate-nitrocellulose explosive gels
Potassium chlorate and lead sulfocyanate explosive
Potassium nitrate explosive mixtures
Potassium nitroaminotetrazole
Pyrotechnic compositions
Pyrotechnic fuses
Pyrotechnic stars
PYX [2,6-bis(picrylamino)-3,5-dinitropyridine]
RDX [cyclonite; hexogen; T4; cyclo-1,3,5-trimethylene-2,4,6-trinitramine; hexahydro-1,3,5-trinitro-S-triazine]
Safety fuse
Salts of organic amino sulfonic acid explosive mixture
Salutes (bulk)
Silver acetylide
Silver azide
Silver fulminate
Silver oxalate explosive mixtures
Silver styphnate
Silver tartrate explosive mixtures
Silver tetrazene
Slurried explosive mixtures of water, inorganic oxidizing salt, gelling agent, fuel, and sensitizer (cap sensitive)
Smokeless powder
Sodatol
Sodium amatol
Sodium azide explosive mixture
Sodium dinitro-ortho-cresolate
Sodium nitrate explosive mixtures
Sodium nitrate-potassium nitrate explosive mixture
Sodium picramate
Squibs
Styphnic acid explosives
Tacot [tetranitro-2,3,5,6-dibenzo-1,3a,4,6a-tetrazapentalene]
TATB [triaminotrinitrobenzene]
TATP [triacetonetriperoxide; acetone peroxide]
TEGDN [triethylene glycol dinitrate]
Tetranitrocarbazole
Tetrazene [tetracene; tetrazine; 1(5-tetrazolyl)-4-guanyl tetrazene hydrate]
Tetrazole explosives
Tetryl [2,4,6-tetranitro-N-methylaniline]
Tetrytol
Thickened inorganic oxidizer salt slurried explosive mixture
TMETN [trimethylolethane trinitrate]
TNEF [trinitroethyl formal]
TNEOC [trinitroethylorthocarbonate]
TNEOF [trinitroethylorthoformate]
TNT [trinitrotoluene; trotyl; trilite; triton]
Torpex
Tridite
Trimethylol ethyl methane trinitrate composition
Trimethylolthane trinitrate-nitrocellulose
Trimonite
Trinitroanisole
Trinitrobenzene
Trinitrobenzenesulfonic acid [picryl sulfonic acid]
Trinitrobenzoic acid
Trinitrocresol
Trinitrofluorenone
Trinitro-meta-cresol
Trinitronaphthalene
Trinitrophenetol
Trinitrophloroglucinol
Trinitroresorcinol
Tritonal
Urea nitrate
Water-bearing explosives having salts of oxidizing acids and nitrogen bases, sulfates, or sulfamates (cap sensitive)
Water-in-oil emulsion explosive compositions
Xanthomonas hydrophilic colloid explosive mixture
## Blasting agent (marked * on ATF list) | BA
Ammonium nitrate explosive mixtures (non-cap sensitive)
ANFO [ammonium nitrate-fuel oil]
Blasting agents, nitro-carbo-nitrates, including non-cap sensitive slurry and water gel explosives
`},
{
  id: "bata",
  short: "BATA",
  tag: "Biological agents",
  name: "MOH/HSA BATA Schedules",
  law: "Biological Agents and Toxins Act 2005 (BATA), First to Fifth Schedules",
  authority: "Health Sciences Authority (formerly MOH Biosafety)",
  source: "https://isomer-user-content.by.gov.sg/4/3dc36fe6-5e64-4ac0-9cbf-1462db809377/List%20of%20biological%20agents%20and%20toxins_06Feb2026.pdf",
  checked: "2026-12-14 (HSA list dated 6 Feb 2026)",
  coverage: "First, Second, Third, Fifth complete. Fourth Schedule covers ALL risk group 2 human pathogens; the named list is non-exhaustive.",
  data: `
## First Schedule Part I (RG3) | 1-I
Brucella canis [brucellosis]
Chlamydia psittaci (avian strains) [psittacosis]
Mycobacterium canettii
Mycobacterium africanum
Mycobacterium bovis (non-BCG strains)
Mycobacterium microti
Mycobacterium tuberculosis [TB; tuberculosis]
Constructed or reconstructed replication-competent form of any bacterium in First Schedule Part I
Blastomyces dermatitidis
Coccidioides immitis
Coccidioides posadasii // except attenuated strains Δchs5 and Δcts2/Δard1/Δcts3 (Fourth Schedule)
Histoplasma capsulatum var. capsulatum
Histoplasma capsulatum var. duboisii
Paracoccidioides brasiliensis
Constructed or reconstructed replication-competent form of any fungus in First Schedule Part I
Flexal virus // Arenaviridae
LCM-Lassa complex viruses (except Lassa virus) // Arenaviridae
Lymphocytic choriomeningitis virus [LCMV] // Arenaviridae
Mopeia virus // Arenaviridae
Akabane virus // Bunyaviridae
Bhanja virus // Bunyaviridae
California encephalitis virus // Bunyaviridae
Hantaan virus [hantavirus] // Bunyaviridae
Seoul virus [hantavirus] // Bunyaviridae
Sin Nombre virus [hantavirus] // Bunyaviridae
Other hantaviruses // Bunyaviridae
Heartland virus // Bunyaviridae
Nairobi sheep disease virus // Bunyaviridae
Severe fever with thrombocytopenia syndrome virus [SFTSV] // Bunyaviridae
Oropouche virus // Bunyaviridae
Japanese encephalitis virus [JEV] // except vaccine strain 14-14-2 (Fourth Schedule)
Louping ill virus
Murray Valley encephalitis virus
Negishi virus
Powassan virus
Rocio virus
St. Louis encephalitis virus
Wesselsbron virus
West Nile virus [WNV]
Herpesvirus ateles
Dhori virus
Influenza A virus subtype H5N1 [avian influenza; bird flu]
Influenza A virus subtype H7N9 [avian influenza]
Thogoto virus
Poliovirus // except Sabin type 1, 2 and 3 vaccine strains (Fourth Schedule)
Orungo virus
Human immunodeficiency virus types 1 and 2 [HIV]
Human T lymphotropic virus types 1 and 2 [HTLV]
Non-advanced HIV lentivirus vectors
Simian immunodeficiency virus [SIV]
Rabies virus
Vesicular stomatitis virus (except Indiana and New Jersey) [VSV]
Everglades virus
Getah virus
Mucambo virus
Ndumu virus
Semliki Forest virus
Tonate virus
Western equine encephalitis virus [WEEV]
Bovine spongiform encephalopathy prion and related animal TSE prions [BSE; mad cow]
Gerstmann-Straussler-Scheinker syndrome prion
Kuru prion
Creutzfeldt-Jakob disease prion [CJD]
Variant Creutzfeldt-Jakob disease prion [vCJD]
Fatal familial insomnia prion
Constructed or reconstructed replication-competent form of any virus in First Schedule Part I
## First Schedule Part II (RG3, weaponisable) | 1-II
Bacillus anthracis [anthrax] // except attenuated strains devoid of pX02, or of pX01 and pX02 (Fourth Schedule)
Bacillus cereus biovar anthracis
Brucella abortus [brucellosis] // except attenuated strains 19 and RB51 (Fourth Schedule)
Brucella melitensis [brucellosis]
Brucella suis [brucellosis]
Burkholderia mallei [glanders]
Burkholderia pseudomallei [melioidosis]
Clostridium botulinum [botulism]
Francisella tularensis [tularaemia; tularemia; rabbit fever] // except attenuated strains Utah 112, LVS, B38 (Fourth Schedule)
Yersinia pestis [plague] // except attenuated strains EV76 and Tjiwidej S (Fourth Schedule)
Constructed or reconstructed replication-competent form of any bacterium in First Schedule Part II
Coxiella burnetii [Q fever]
Rickettsia (all species) [typhus; Rocky Mountain spotted fever]
Constructed or reconstructed replication-competent form of any Rickettsia in First Schedule Part II
Rift Valley fever virus [RVFV] // except vaccine strain MP-12 (Fourth Schedule)
Middle East respiratory syndrome coronavirus [MERS; MERS-CoV]
Severe acute respiratory syndrome coronavirus [SARS; SARS-CoV]
Yellow fever virus // except vaccine strain 17-D (Fourth Schedule)
Monkeypox virus [mpox; MPXV]
Eastern equine encephalitis virus [EEEV]
Venezuelan equine encephalitis virus [VEEV]
Constructed or reconstructed replication-competent form of any virus in First Schedule Part II
## Second Schedule (RG4) | 2nd
Chapare virus
Guanarito virus [Venezuelan haemorrhagic fever]
Junin virus [Argentine haemorrhagic fever]
Lassa fever virus [Lassa virus]
Lujo virus
Machupo virus [Bolivian haemorrhagic fever]
Sabia virus [Brazilian haemorrhagic fever]
Crimean-Congo haemorrhagic fever virus [CCHF; CCHFV]
Ebola virus [EBOV; Ebola haemorrhagic fever]
Marburg virus [MARV]
Tick-borne encephalitis viruses [TBEV]
Kumlinge virus
Cercopithecine herpesvirus 1 [B virus; Herpesvirus simiae; monkey B virus]
1918 pandemic influenza virus [Spanish flu]
Hendra virus
Nipah virus
Variola major virus [smallpox]
Variola minor virus [alastrim; smallpox]
Constructed or reconstructed replication-competent form of any biological agent in Second Schedule
## Third Schedule (RG2, large-scale production) | 3rd
Bordetella pertussis [whooping cough]
Legionella (all species and all Legionella-like organisms) [Legionnaires disease]
Hepatitis B virus [HBV]
## Fifth Schedule (toxins) | 5th
Botulinum toxins (types A to G) [botulinum neurotoxin; BoNT; botox]
Clostridium perfringens toxins [epsilon toxin]
HT-2 toxin
Staphylococcal enterotoxins [SEB; staphylococcal enterotoxin B]
Shigatoxins [Shiga toxin]
T-2 toxin [trichothecene mycotoxin]
Tetanus toxin [tetanospasmin]
Verotoxins
## Fourth Schedule (RG2, named examples; non-exhaustive) | 4th
Acinetobacter baumannii
Acinetobacter calcoaceticus
Acinetobacter lwoffii
Acinetobacter haemolyticus
Actinomadura madurae
Actinomadura pelletieri
Actinobacillus (all species)
Actinomycetaceae (all members)
Aeromonas hydrophila
Alcaligenes spp.
Amycolatopsis orientalis subsp. orientalis
Anaerobiospirillum succiniproducens
Arachnia propionica
Arizona spp.
Bacillus anthracis (attenuated strains devoid of plasmid pX02)
Bacillus anthracis (attenuated strains devoid of plasmids pX01 and pX02)
Bacillus cereus
Bacillus circulans
Bacteroides spp.
Bartonella (all species)
Bordetella pertussis [whooping cough]
Bordetella (all species other than B. pertussis)
Borrelia (all species) [Lyme disease]
Brevibacterium spp.
Brucella abortus (attenuated strain 19)
Brucella abortus (attenuated strain RB51)
Burkholderia cepacia [Pseudomonas cepacia]
Campylobacter coli
Campylobacter fetus
Campylobacter jejuni
Cardiobacterium hominis
Chromobacterium violaceum
Chlamydia pneumoniae
Chlamydia psittaci (non-avian strains)
Chlamydia trachomatis
Citrobacter freundii
Clostridium spp. (except Clostridium botulinum) [C. difficile; Clostridium tetani; Clostridium perfringens]
Corynebacterium amycolatum
Corynebacterium diphtheriae [diphtheria]
Corynebacterium equi
Corynebacterium haemolyticum
Corynebacterium pseudotuberculosis
Corynebacterium pyogenes
Corynebacterium renale
Corynebacterium xerosis
Cutibacterium acnes
Edwardsiella tarda
Eggerthella lenta [Eubacterium lentum]
Eikenella corrodens
Enterobacter spp.
Enterococcus spp.
Erysipelothrix rhusiopathiae
Escherichia coli [E. coli]
Flavobacterium meningosepticum
Francisella novicida
Francisella philomiragia
Francisella tularensis (attenuated strain Utah 112)
Francisella tularensis (attenuated live vaccine strain) [LVS]
Francisella tularensis (attenuated strain B38)
Fusobacterium spp.
Haemophilus ducreyi
Haemophilus influenzae
Haemophilus spp.
Helicobacter pylori
Klebsiella (all species and serotypes)
Legionella spp. [Fluoribacter]
Leptospira interrogans (all serovars) [leptospirosis]
Listeria (all species)
Methylobacterium mesophilicum
Mimae polymorpha
Moraxella (all species)
Morganella morganii
Mycobacterium abscessus
Mycobacterium avium
Mycobacterium bovis (BCG strains) [BCG]
Mycobacterium chelonae
Mycobacterium fortuitum
Mycobacterium gordonae
Mycobacterium kansasii
Mycobacterium peregrinum
Mycobacterium leprae [leprosy]
Mycobacterium malmoense
Mycobacterium marinum
Mycobacterium paratuberculosis
Mycobacterium scrofulaceum
Mycobacterium simiae
Mycobacterium szulgai
Mycobacterium ulcerans
Mycobacterium xenopi
Mycoplasma (all species)
Neisseria gonorrhoeae
Neisseria meningitidis
Neisseria sicca
Nocardia spp.
Pasteurella spp.
Peptostreptococcus spp.
Plesiomonas shigelloides
Porphyromonas spp.
Prevotella spp.
Proteus (all species)
Providencia spp.
Pseudomonas aeruginosa
Ralstonia pickettii
Rhodococcus equi
Salmonella arizonae
Salmonella enteritidis
Salmonella paratyphi A, B and C
Salmonella (other serovars)
Salmonella typhimurium
Salmonella typhi [typhoid]
Serpulina spp.
Serratia liquefaciens
Serratia marcescens
Shigella boydii
Shigella dysenteriae (other than type 1)
Shigella dysenteriae type 1
Shigella flexneri
Shigella sonnei
Sphaerophorus necrophorus
Staphylococcus aureus [MRSA]
Staphylococcus epidermidis
Staphylococcus spp.
Stenotrophomonas maltophilia
Streptobacillus moniliformis
Streptococcus spp.
Treponema spp. [syphilis]
Ureaplasma urealyticum
Vibrio spp. [cholera; Vibrio cholerae]
Virgibacillus pantothenticus
Yersinia pestis (attenuated strain EV76)
Yersinia pestis (attenuated strain Tjiwidej S)
Yersinia spp. (except Yersinia pestis)
Coxiella burnetii (attenuated phase II, plaque-purified clone of Nine Mile strain)
Aspergillus brasiliensis
Aspergillus flavus
Aspergillus fumigatus
Aspergillus nidulans
Aspergillus niger
Aspergillus ochraceus
Aspergillus ustus
Cladophialophora bantiana
Coccidioides posadasii (attenuated strain Δchs5)
Coccidioides posadasii (attenuated strain Δcts2/Δard1/Δcts3)
Emmonsia parva var. parva
Emmonsia parva var. crescens
Epidermophyton floccosum
Fonsecaea compacta
Fonsecaea pedrosoi
Fusarium chlamydosporum
Fusarium solani
Madurella grisea
Madurella mycetomatis
Microsporum spp.
Neotestudina rosatii
Pneumocystis jirovecii
Rhizomucor spp.
Rhizopus oryzae
Scedosporium apiospermum
Scedosporium prolificans
Sporothrix schenckii
Trichophyton spp.
Candida spp. // yeast
Cryptococcus neoformans var. neoformans // yeast
Cryptococcus neoformans var. gattii // yeast
Malassezia furfur [Pityrosporum ovale; Pityrosporum orbiculare] // yeast
Penicillium marneffei [Talaromyces marneffei] // yeast
Rhodotorula mucilaginosa // yeast
Rhodotorula rubra // yeast
Trichosporon mucoides // yeast
Acanthamoeba spp.
Ancylostoma duodenale [hookworm]
Angiostrongylus cantonensis
Angiostrongylus costaricensis
Anisakis simplex
Ascaris lumbricoides
Ascaris suum
Babesia divergens
Babesia microti
Balantidium coli
Blastocystis hominis
Brugia malayi
Brugia pahangi
Brugia timori
Capillaria spp.
Contracaecum osculatum
Cryptosporidium spp.
Cyclospora spp.
Dicrocoelium dendriticum
Dientamoeba fragilis
Diphyllobothrium latum
Dracunculus medinensis
Echinococcus granulosus
Echinococcus multilocularis
Echinococcus vogeli
Entamoeba histolytica
Enterocytozoon bieneusi
Enterobius vermicularis
Fasciolopsis buski
Fasciola gigantica
Fasciola hepatica
Giardia lamblia [Giardia intestinalis]
Heterophyes spp.
Hymenolepis diminuta
Hymenolepis nana (human origin)
Isospora belli
Leishmania spp.
Loa loa
Mansonella ozzardi
Mansonella perstans
Mansonella streptocerca
Metagonimus spp.
Microsporidia spp.
Naegleria spp.
Necator americanus
Onchocerca volvulus
Opisthorchis spp. [Clonorchis]
Paragonimus spp.
Plasmodium spp. (human and simian) [malaria; Plasmodium falciparum]
Pseudoterranova decipiens
Sarcocystis suihominis
Schistosoma spp.
Strongyloides spp.
Taenia saginata
Taenia solium
Toxocara canis
Toxocara cati
Toxoplasma gondii
Trichinella nativa
Trichinella nelsoni
Trichinella pseudospiralis
Trichinella spiralis
Trichostrongylus spp.
Trichuris trichiura
Trichomonas vaginalis
Trypanosoma brucei brucei
Trypanosoma brucei rhodesiense
Trypanosoma brucei gambiense
Trypanosoma cruzi [Chagas]
Trypanosoma rangeli
Wuchereria bancrofti
Adenoviridae [adenovirus]
Ippy virus // Arenaviridae
Mobala virus // Arenaviridae
Amapari virus // Arenaviridae
Latino virus // Arenaviridae
Parana virus // Arenaviridae
Pichinde virus // Arenaviridae
Tamiami virus // Arenaviridae
Astroviridae [astrovirus]
Bunyamwera virus
Hazara virus
Rift Valley fever virus (vaccine strain MP-12)
Uukuviruses
Prospect Hill virus
Sandfly fever virus
Toscana virus
Other Bunyaviridae known to be pathogenic
Hepatitis E virus [HEV]
Norovirus
Sapovirus
Human coronavirus (except novel coronavirus)
SARS-CoV-2 [COVID-19]
Dengue viruses type 1-4 [dengue; DENV]
Hepatitis G virus
Hepatitis C virus [HCV]
Japanese encephalitis vaccine strain SA 14-14-2
Kunjin virus
Yellow fever virus vaccine strain 17-D
Usutu virus
Zika virus
Other flaviviruses known to be pathogenic [Ilheus virus; Ntaya virus]
Hepatitis B virus [HBV]
Hepatitis D (Delta) virus
Cytomegalovirus [CMV]
Epstein-Barr virus [EBV]
Herpes simplex virus types 1 and 2 [HSV]
Varicella-zoster virus [chickenpox; VZV]
Human herpesvirus types 6, 7 and 8
Human metapneumovirus
Influenza A, B and C viruses (except H5N1, H7N9 and 1918 pandemic strain) [flu; influenza]
BK and JC viruses
Human papillomaviruses [HPV]
Simian virus 40 [SV40]
Cedar virus
Measles virus
Mumps virus
Parainfluenza viruses types 1-5
Respiratory syncytial virus [RSV]
Human parvovirus B19
Coxsackieviruses
Echoviruses
Encephalomyocarditis virus [EMCV]
Enteroviruses
Rhinoviruses
Hepatitis A virus [HAV]
Poliovirus vaccine strain Sabin type 1
Poliovirus vaccine strain Sabin type 2
Poliovirus vaccine strain Sabin type 3
Buffalopox virus
Cowpox virus
Milker's nodes virus
Molluscum contagiosum virus
Orf virus
Vaccinia virus
Yatapox viruses (Tana and Yaba)
Rotavirus
HIV lentiviral vector system (meeting at least 2 listed features)
Duvenhage virus
Vesicular stomatitis virus (Indiana and New Jersey)
Bebaru virus
Chikungunya virus [CHIKV]
O'nyong-nyong virus
Other known alphaviruses
Mayaro virus
Ross River virus
Rubella virus
Sindbis virus
`},
{
  id: "cwc",
  short: "CWC",
  tag: "Chemical weapons",
  name: "CWC Scheduled Chemicals",
  law: "Chemical Weapons (Prohibition) Act 2000 / Chemical Weapons Convention Annex on Chemicals",
  authority: "Singapore Customs (National Authority CWC)",
  source: "https://www.customs.gov.sg/files/businesses/guidetonacwclicencewithschchemlist.pdf",
  checked: "2026-12-14 (Schedule 1 items 13-16 from OPCW, in force 7 Jun 2020)",
  coverage: "Complete at group level. Families (e.g. 'O-Alkyl phosphonofluoridates') cover many compounds not named here: check structure, not just name.",
  data: `
## Schedule 1A (toxic chemical) | 1A
O-Alkyl (<=C10, incl. cycloalkyl) alkyl (Me, Et, n-Pr or i-Pr) phosphonofluoridates [Sarin; GB; Soman; GD; Cyclosarin; GF] {107-44-8; 96-64-0; 329-99-7}
O-Alkyl (<=C10) N,N-dialkyl phosphoramidocyanidates [Tabun; GA] {77-81-6}
O-Alkyl S-2-dialkylaminoethyl alkyl phosphonothiolates [VX; V-agents] {50782-69-9}
Sulfur mustards [mustard gas; H; HD; sesquimustard; Q; O-mustard; T; 2-chloroethylchloromethylsulfide] {505-60-2; 2625-76-5; 3563-36-8; 63869-13-6; 63905-10-2; 142868-93-7; 142868-94-8; 63918-90-1; 63918-89-8}
Lewisites [Lewisite 1; L1; Lewisite 2; Lewisite 3; 2-chlorovinyldichloroarsine] {541-25-3; 40334-69-8; 40334-70-1}
Nitrogen mustards [HN1; HN2; HN3; mechlorethamine; bis(2-chloroethyl)ethylamine; tris(2-chloroethyl)amine] {538-07-8; 51-75-2; 555-77-1}
Saxitoxin [STX] {35523-89-8}
Ricin {9009-86-3}
P-Alkyl N-(1-(dialkylamino)alkylidene)phosphonamidic fluorides [Novichok; A-230] // Schedule 1A item 13 (added 2020)
O-Alkyl N-(1-(dialkylamino)alkylidene)phosphoramidofluoridates [Novichok; A-232; A-234] {2387496-04-8; 2387496-06-0} // Schedule 1A item 14 (added 2020)
Methyl-(bis(diethylamino)methylene)phosphonamidofluoridate [Novichok; A-242] {2387496-14-0} // Schedule 1A item 15 (added 2020)
Carbamates (quaternaries and bisquaternaries of dimethylcarbamoyloxypyridines) // Schedule 1A item 16 (added 2020)
## Schedule 1B (precursor) | 1B
Alkyl (Me, Et, n-Pr or i-Pr) phosphonyldifluorides [DF; methylphosphonyl difluoride] {676-99-3}
O-Alkyl O-2-dialkylaminoethyl alkyl phosphonites [QL] {57856-11-8}
Chlorosarin [O-isopropyl methylphosphonochloridate] {1445-76-7}
Chlorosoman [O-pinacolyl methylphosphonochloridate] {7040-57-5}
## Schedule 2A (toxic chemical) | 2A
Amiton [O,O-diethyl S-[2-(diethylamino)ethyl] phosphorothiolate; VG] {78-53-5}
PFIB [1,1,3,3,3-pentafluoro-2-(trifluoromethyl)-1-propene; perfluoroisobutylene] {382-21-8}
## Schedule 2A* (toxic chemical, lower thresholds) | 2A*
BZ [3-quinuclidinyl benzilate; QNB] {6581-06-2}
## Schedule 2B (precursor) | 2B
Chemicals containing a phosphorus atom bonded to one methyl, ethyl or propyl group (not further carbon) [methylphosphonyl dichloride; dimethyl methylphosphonate; DMMP; DC] {676-97-1; 756-79-6} // Fonofos (944-22-9) exempt
N,N-Dialkyl (Me, Et, n-Pr or i-Pr) phosphoramidic dihalides
Dialkyl N,N-dialkyl phosphoramidates
Arsenic trichloride {7784-34-1}
2,2-Diphenyl-2-hydroxyacetic acid [benzilic acid] {76-93-7}
Quinuclidin-3-ol [3-quinuclidinol] {1619-34-7}
N,N-Dialkyl aminoethyl-2-chlorides and corresponding protonated salts
N,N-Dialkyl aminoethane-2-ols and corresponding protonated salts // N,N-dimethylaminoethanol (108-01-0) and N,N-diethylaminoethanol (100-37-8) exempt
N,N-Dialkyl aminoethane-2-thiols and corresponding protonated salts
Thiodiglycol [bis(2-hydroxyethyl)sulfide; TDG] {111-48-8}
Pinacolyl alcohol [3,3-dimethylbutan-2-ol] {464-07-3}
## Schedule 3A (toxic chemical) | 3A
Phosgene [carbonyl dichloride; CG] {75-44-5}
Cyanogen chloride [CK] {506-77-4}
Hydrogen cyanide [HCN; AC; hydrocyanic acid; prussic acid] {74-90-8}
Chloropicrin [trichloronitromethane; PS] {76-06-2}
## Schedule 3B (precursor) | 3B
Phosphorus oxychloride [POCl3; phosphoryl chloride] {10025-87-3}
Phosphorus trichloride [PCl3] {7719-12-2}
Phosphorus pentachloride [PCl5] {10026-13-8}
Trimethyl phosphite {121-45-9}
Triethyl phosphite {122-52-1}
Dimethyl phosphite {868-85-9}
Diethyl phosphite {762-04-9}
Sulfur monochloride [disulfur dichloride; sulphur monochloride] {10025-67-9}
Sulfur dichloride [sulphur dichloride] {10545-99-0}
Thionyl chloride {7719-09-7}
Ethyldiethanolamine {139-87-7}
Methyldiethanolamine [MDEA] {105-59-9}
Triethanolamine [TEA] {102-71-6}
`},
{
  id: "nea-hs",
  short: "NEA",
  tag: "Hazardous substances",
  name: "NEA Hazardous Substances (HS licence list)",
  law: "Environmental Protection and Management Act (EPMA) Second Schedule: substances needing an NEA Hazardous Substances licence",
  authority: "National Environment Agency",
  source: "https://www.nea.gov.sg/our-services/pollution-control/chemical-safety/hazardous-substances",
  checked: "2026-12-14 (NEA Table 1 updated 31 Dec 2025, amendments in force to 27 Feb 2026)",
  coverage: "Complete: every entry in NEA Table 1 (EPMA Second Schedule). Members of grouped entries (e.g. arsenical substances, CFCs) are listed individually. CAS numbers from NEA Annex I or added for convenience. Exclusions are as printed by NEA.",
  data: `
## Controlled hazardous substance (EPMA Second Schedule) | HS
1,2-Dibromoethane (EDB) {106-93-4}
2,2-Diphenyl-2-hydroxyacetic acid {76-93-7} // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of 2,2-Diphenyl-2- hydroxyacetic acid.
Acetic acid {64-19-7} // Exclusions: Substances containing not more than 80%, weight in weight, of acetic acid; Preparations and solutions for photographic use.
Acetic anhydride {108-24-7}
Acetochlor
Acetyl bromide {506-96-7}
Alachlor {15972-60-8}
Alkali metal bifluorides; Ammonium bifluoride; Potassium fluoride; Sodium fluoride; Potassium silicofluoride; Sodium silicofluoride; Silicofluoric acid // Exclusions: Preparations containing not more than 0.3%, weight in weight, of potassium fluoride in radiator protectors; Preparations containing not more than 0.96%, weight in weight, of potassium fluoride in photographic chemicals; Substances containing not more than 3%, weight in weight, of sodium fluoride or sodium silicofluoride as a preservative; Substances containing sodium fluoride intended for the treatment of human ailments.
Alkyl (Me, Et, n-Pr or i-Pr) phosphonyldifluorides // includes DF: Methylphosphonyldifluoride ; controlled from 21 Aug 2023
Allyl isothiocyanate {57-06-7}
Amiton: O,O-Diethyl S-(2-(diethylamino)ethyl) phosphorothiolate and corresponding alkylated or protonated salts
Amitraz
Amitrole {61-82-5} // controlled from 1 Mar 2023
Ammonia {7664-41-7} // Exclusions: Preparations and solutions of ammonia containing not more than 10%, weight in weight, of ammonia; Refrigeration equipment; Photographic and plan developers; Hair colour dyes; Perm lotions; Smelling bottles.
Ammonium chlorate {10192-29-7}
Anionic surface active agents // Exclusions: Preparations containing less than 5% by weight of anionic surface active agents; Preparations containing anionic surface active agents which are not less than 90% biodegradable under a test carried out in accordance with that part of the OECD method which is referred to as “Confirmatory Test Procedure” in European Communities Council Directive No. 73/405/EEC (C) or other equivalent test methods acceptable to the Director-General.
Antimony pentachloride {7647-18-9} // Exclusions: Polishes
Antimony trihydride {7803-52-3}
Arsenical substances // Exclusions: Pyrites ores or sulphuric acid containing arsenical poisons as natural impurities; Animal feeding stuffs containing not more than 0.005%, weight in weight, of 4-hydroxy-3- nitrophenyl-arsonic acid and not containing any other arsenical poison; Animal feeding stuffs containing not more than 0.01%, weight in weight, of arsanilic acid and not containing any other arsenical poison; Animal feeding stuffs containing not more than 0.0375%, weight in weight, of carbarsone and not containing any other arsenical poison.
Arsenic acid // listed under Arsenical substances; that group's exclusions apply
Arsenic sulphide // listed under Arsenical substances; that group's exclusions apply
Arsenic trichloride {7784-34-1} // listed under Arsenical substances; that group's exclusions apply
Arsine {7784-42-1} // listed under Arsenical substances; that group's exclusions apply
Calcium arsenite // listed under Arsenical substances; that group's exclusions apply
Copper arsenate // listed under Arsenical substances; that group's exclusions apply
Copper arsenite // listed under Arsenical substances; that group's exclusions apply
Lead arsenate // listed under Arsenical substances; that group's exclusions apply
Organic compounds of arsenic // listed under Arsenical substances; that group's exclusions apply
Oxides of arsenic // listed under Arsenical substances; that group's exclusions apply
Potassium arsenite // listed under Arsenical substances; that group's exclusions apply
Sodium arsenate // listed under Arsenical substances; that group's exclusions apply
Sodium arsenite // listed under Arsenical substances; that group's exclusions apply
Sodium thioarsenate // listed under Arsenical substances; that group's exclusions apply
Asbestos in the form of crocidolite, actinolite,  Asbestos in the form of chrysotile in any vehicle anthophyllite, amosite, tremolite, chrysotile and brake or clutch lining installed in any vehicle amphiboles and products containing these forms registered before 1st April 1995. of asbestos
Atrazine
Benzidine; its salts
Bis(chloromethyl)ether
Boric acid; Sodium borate {10043-35-3} // Exclusions: Boric acid or sodium borate in medicinal preparations, cosmetics, toilet preparations and substances being preparations intended for human consumption; Preparations containing boric acid or sodium borate or a combination of both where water or solvent is not the only other part of the composition.
Boron tribromide {10294-33-4}
Boron trichloride {10294-34-5}
Boron trifluoride {7637-07-2; 13319-75-0}
Bromine; Bromine solutions {7726-95-6}
BZ: 3-Quinuclidinyl benzilate {6581-06-2} // controlled from 21 Aug 2023
Cadmium and its compounds in controlled EEE // Exclusions: Controlled EEE containing cadmium not exceeding 0.01% maximum concentration value by weight of homogeneous material in controlled EEE; Cadmium and its compounds in electrical contact; Cadmium in filter glass or glass used for reflectance standards; Cadmium in printing ink for the application of enamel on glass; Cadmium alloy as electrical or mechanical solder joint to electrical conductor located directly on voice coil in transducer used in high‑powered loudspeaker with sound pressure level of 100 dB (A) or more; Cadmium and cadmium oxide in thick film paste used on aluminium bonded beryllium oxide.
Cadmium-containing silver brazing alloy
Captafol {2425-06-1}
Carbamates // Exclusions: Benomyl; Carbendazim; Chlorpropham; Propham; Thiophanate-methyl; Preparations containing not more than 1%, weight in weight, of propoxur and not containing any other carbamate; Preparations containing not more than 1%, weight in weight, of methomyl and not containing any other carbamate.
Carbamates (quaternaries and bisquaternaries of dimethylcarbamoyloxypyridines) // controlled from 21 Aug 2023 ; Quaternaries of dimethylcarbamoyloxypyridines: ; 1-(N,N-dialkyl(≤C10)-N-(n-(hydroxyl, cyano, acetoxy)alkyl(≤C10)) ammonio)-n-(N-(3- dimethylcarbamoxy-α-picolinyl)-N,N-dialkyl(≤C10) ammonio)decane dibromide (n=1-8), which include but are not limited to — ; includes 1-(N,N-dimethyl-N-(2-; hydroxy)ethylammonio)-10-(N-(3-; dimethylcarbamoxy-α-picolinyl)-N,N-; dimethylammonio)decane dibromide ; Bisquaternaries of dimethylcarbamoyloxypyridines: 1,n-Bis(N-(3- dimethylcarbamoxy-α-picolyl)-N,N-dialkyl(≤C10) ammonio)-alkane-(2,(n-1)-dione) dibromide ; (n=2-12), which include but are not limited to — ; includes 1,10-Bis(N-(3-dimethylcarbamoxy-α-; picolyl)-N-ethyl-N-; methylammonio)decane-2,9-dione; dibromide
Carbon monoxide {630-08-0} // Exclusions: Gas mixtures containing carbon monoxide weighing less than 1 metric tonne; Gas mixtures containing carbon monoxide as by- products from combustion activities.
Carbon tetrafluoride {75-73-0}
Chemicals, except for those listed in Schedule 1 of the Annex on Chemicals of the Chemical Weapons Convention, containing a phosphorus atom to which is bonded one methyl, ethyl or propyl (normal or iso) group but not further carbon atoms // includes Methylphosphonyl dichloride; Dimethyl methylphosphonate ; controlled from 21 Aug 2023 ; Exclusions: Fonofos: O-Ethyl S-phenyl ethylphosphonothiolothionate; Substances containing not more than 30%, weight in weight, of any of these chemicals, excluding methylphosphonyl dichloride and ethylphosphonic dichloride.
Chlorinated hydrocarbons // Exclusions: Paper impregnated with not more than 0.3%, weight in weight, of benzene hexachloride or gamma - BHC provided it is labelled with directions that no food, wrapped or unwrapped, or food utensils are to be placed on the treated paper, and that it is not to be used where food is prepared or served.
Aldrin // listed under Chlorinated hydrocarbons; that group's exclusions apply
Benzene hexachloride (BHC) // listed under Chlorinated hydrocarbons; that group's exclusions apply
Bromocyclen // listed under Chlorinated hydrocarbons; that group's exclusions apply
Camphechlor (Toxaphene) [Toxaphene] // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlorbenside // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlorbicyclen // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlordane // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlordecone // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlordimeform // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlorfenethol // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlorfenson // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlorfensulphide // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlorobenzilate // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chloropropylate // listed under Chlorinated hydrocarbons; that group's exclusions apply
Dicophane (DDT) pp'-DDT [DDT] // listed under Chlorinated hydrocarbons; that group's exclusions apply
Dicofol {115-32-2} // listed under Chlorinated hydrocarbons; that group's exclusions apply
Dieldrin // listed under Chlorinated hydrocarbons; that group's exclusions apply
Endosulfan // listed under Chlorinated hydrocarbons; that group's exclusions apply
Endrin // listed under Chlorinated hydrocarbons; that group's exclusions apply
Fenazaflor // listed under Chlorinated hydrocarbons; that group's exclusions apply
Fenson // listed under Chlorinated hydrocarbons; that group's exclusions apply
Fluorbenzide // listed under Chlorinated hydrocarbons; that group's exclusions apply
Gamma benzene hexachloride (Gamma - BHC), also known as Lindane [Lindane] // listed under Chlorinated hydrocarbons; that group's exclusions apply
HCH (mixed isomers) // listed under Chlorinated hydrocarbons; that group's exclusions apply
HEOD (1,2,3,4,10,10-hexachloro-6,7-epoxy- 1,4,4a,5,6,7,8,8a- octahydro-1, 4 (exo): 5,8 (endo)-dimethano naphthalene) // listed under Chlorinated hydrocarbons; that group's exclusions apply
HHDN (1,2,3,4,10,10-hexachloro-1,4,4a,5,8,8a- hexahydro-1,4 (exo):5,8 (endo)-dimethano naphthalene) // listed under Chlorinated hydrocarbons; that group's exclusions apply
Heptachlor // listed under Chlorinated hydrocarbons; that group's exclusions apply
Hexachloroethane // listed under Chlorinated hydrocarbons; that group's exclusions apply
Isobenzan // listed under Chlorinated hydrocarbons; that group's exclusions apply
Isodrin // listed under Chlorinated hydrocarbons; that group's exclusions apply
Kelevan // listed under Chlorinated hydrocarbons; that group's exclusions apply
Methoxychlor (1,1,1-trichloro-2,2-di-(p- methoxyphenyl) ethane) // listed under Chlorinated hydrocarbons; that group's exclusions apply
Mirex // listed under Chlorinated hydrocarbons; that group's exclusions apply
Polychlorinated butadienes // listed under Chlorinated hydrocarbons; that group's exclusions apply
Tetrachlorodiphenylethane (TDE; 1,1-dichloro-2,2-bis (p-chlorophenyl) ethane) [TDE] // listed under Chlorinated hydrocarbons; that group's exclusions apply
Tetradifon // listed under Chlorinated hydrocarbons; that group's exclusions apply
Tetrasul // listed under Chlorinated hydrocarbons; that group's exclusions apply
Allied chlorinated hydrocarbon compounds used as pesticides (insecticides, acaricides, etc.) // listed under Chlorinated hydrocarbons; that group's exclusions apply
Chlorine {7782-50-5} // Exclusions: Chlorine used for chlorination of water in swimming pools.
Chlorine trifluoride {7790-91-2}
Chlorobenzenes
Monochlorobenzene // listed under Chlorobenzenes; that group's exclusions apply
Meta-dichlorobenzene // listed under Chlorobenzenes; that group's exclusions apply
Ortho-dichlorobenzene // listed under Chlorobenzenes; that group's exclusions apply
Trichlorobenzene // listed under Chlorobenzenes; that group's exclusions apply
Tetrachlorobenzene // listed under Chlorobenzenes; that group's exclusions apply
Pentachlorobenzene // listed under Chlorobenzenes; that group's exclusions apply
Hexachlorobenzene // listed under Chlorobenzenes; that group's exclusions apply
Chlorophenols // Exclusions: Substances containing not more than 1%, weight in weight, of chlorophenols.
Monochlorophenol // listed under Chlorophenols; that group's exclusions apply
Dichlorophenol // listed under Chlorophenols; that group's exclusions apply
Trichlorophenol // listed under Chlorophenols; that group's exclusions apply
Tetrachlorophenol // listed under Chlorophenols; that group's exclusions apply
Pentachlorophenol and its salts and esters // listed under Chlorophenols; that group's exclusions apply
Chlorophenoxyacids; their salts, esters, amines [2,4,5-T]
Chloropicrin {76-06-2}
Chlorosarin: O-Isopropyl methylphosphonochloridate {1445-76-7} // controlled from 21 Aug 2023
Chlorosilanes
Hexachlorodisilane // listed under Chlorosilanes; that group's exclusions apply
Phenyltrichlorosilane // listed under Chlorosilanes; that group's exclusions apply
Tetrachlorosilane // listed under Chlorosilanes; that group's exclusions apply
Chlorosoman: O-Pinacolyl methylphosphonochloridate {7040-57-5} // controlled from 21 Aug 2023
Chlorosulphonic acid [chlorosulfonic acid] {7790-94-5}
Chromic acid {7738-94-5} // Exclusions: Substances containing not more than 9%, weight in weight, of chromic acid; Photographic solutions containing chromic acid in individual containers containing not more than 15 kilograms each of such solutions and of aggregate weight of not more than 500 kilograms of such solutions.
Cyanides, not including cyanogen chloride // Exclusions: Ferrocyanides; Ferricyanides; Acetonitrile; Acrylonitrile; Butyronitrile; 2-Dimethylaminoacetonitrile; Isobutyronitrile; Methacrylonitrile; Propionitrile.
Cyanogen chloride {506-77-4}
Dechlorane plus {13560-89-9} // controlled from 1 Mar 2023
Dialkyl (Me, Et, n-Pr or i-Pr) N,N-dialkyl (Me, Et, n-Pr or i-Pr)-phosphoramidates // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of dialkyl (Me, Et, n-Pr or i-Pr) N,N-dialkyl (Me, Et, n-Pr or i-Pr)-phosphoramidates.
Diborane {19287-45-7}
Dibromochloropropane {96-12-8}
Diethyl phosphite {762-04-9} // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of diethyl phosphite.
Diethyl sulphate {64-67-5}
Dinitro-ortho-cresol (DNOC) and its salts (such as ammonium salt, potassium salt and sodium salt)
Dinosam; its compounds with a metal or a base {4097-36-3}
Dinoseb and its salts and esters [Binapacryl] {88-85-7}
Diquat; its salts
Drazoxolon; its salts {5707-69-7} // Exclusions: Dressings on seeds.
Dustable powder formulations containing a combination of - Benomyl at or above 7 percent, carbofuran at above 10 percent, thiram at or above 15 percent.
Endothal; its salts {145-73-3; 28874-46-6; 129-67-9}
Epichlorohydrin {106-89-8}
Ethyl mercaptan {75-08-1} // Exclusions: Substances containing less than 1%, weight in weight, of ethyl mercaptan
Ethylene dichloride {107-06-2}
Ethylene imine {151-56-4}
Ethylene oxide {75-21-8} // Exclusions: Mixtures of inert gases and ethylene oxide comprising not more than 12%, weight in weight, of ethylene oxide contained in cylinders of water capacity less than 47 litres and for aggregate of not more than 3 numbers of such cylinders.
Ferric chloride {7705-08-0}
Fipronil {120068-37-3} // Exclusions: Formulated products containing Fipronil approved for household use and belonging to Table 5 of the WHO Recommended Classification of Pesticides by hazard.
Fluorine {7782-41-4}
Fluoroacetamide {640-19-7}
Formaldehyde {50-00-0} // Exclusions: Photographic glazing or hardening solutions; Any substance (except paint) containing not more than 5%, weight in weight, of formaldehyde
Formaldehyde in paint {50-00-0} // Exclusions: Paint containing less than 0.01%, weight in weight, of formaldehyde; Paint containing formaldehyde for application on outdoor areas or for industrial use, if — (a)     the paint is sold or supplied in a container with a label affixed on the exterior of the container; and (b)     the label complies with Part IV of this Schedule.
Formic acid {64-18-6} // Exclusions: Substances containing not more than 5%, weight in weight, of formic acid.
Germane {7782-65-2}
Hexabromocyclododecane (HBCD) {3194-55-6; 25637-99-4; 134237-50-6; 134237-51-7; 134237-52-8}
Hexavalent chromium in controlled EEE // Exclusions: Controlled EEE containing hexavalent chromium not exceeding 0.1% maximum concentration value by weight of homogeneous material in controlled EEE ; Hexavalent chromium as anticorrosion agent, not exceeding 0.75% by weight, in the cooling solution of carbon steel cooling system in absorption refrigerator.
Hexazinone
Hydrazine anhydrous; Hydrazine aqueous solutions {302-01-2}
Hydrochloric acid {7647-01-0} // Exclusions: Substances containing not more than 9%, weight in weight, of hydrochloric acid.
Hydrofluoric acid // Exclusions: Preparations or solutions containing not more than 2%, weight in weight, of hydrofluoric acid.
Hydrofluorocarbons, including mixtures // Exclusions: Any manufactured product containing any substance mentioned in the opposite column, not being a container containing such a substance.
1,1,2,2-tetrafluoroethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1,2-tetrafluoroethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,2-Trifluoroethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1,3,3-Pentafluoropropane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1,3,3-Pentafluorobutane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1,2,3,3,3-Heptafluoropropane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1,2,2,3-Hexafluoropropane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1,2,3,3-Hexafluoropropane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1,3,3,3-Hexafluoropropane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,2,2,3-pentafluoropropane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1,2,2,3,4,5,5,5 decafluoropentane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
Difluoromethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
Pentafluoroethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1,1-Trifluoroethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
Fluoromethane (Methyl Fluoride) // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,2-Difluoroethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
1,1-Difluoroethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
Trifluoromethane // listed under Hydrofluorocarbons, including mixtures; that group's exclusions apply
Hydrogen chloride
Hydrogen cyanide; Hydrocyanic acid {74-90-8} // Exclusions: Preparations of wild cherry; In reagent kits supplied for medical or veterinary purposes, substances containing less than the equivalent of 0.1%, weight in weight, of hydrocyanic acid.
Hydrogen fluoride {7664-39-3}
Hydrogen selenide {7783-07-5}
Iprodione {36734-19-7} // controlled from 1 Mar 2023
Isocyanates // Exclusions: Polyisocyanates containing less than 0.7%, weight in weight, of free monomeric diisocyanates; Pre-polymerised isocyanates in polyurethane paints and lacquers; Hardeners and bonding agents for immediate use in adhesives.
Lead and its compounds in controlled EEE // Exclusions: Controlled EEE containing lead not exceeding 0.1% maximum concentration value by weight of homogeneous material in controlled EEE; Lead in glass of cathode ray tube; Lead, not exceeding 0.2% by weight, in glass of fluorescent tube; Lead, not exceeding 0.35% by weight, as an alloying element in steel for machining purposes or galvanised steel; Lead, not exceeding 0.4% by weight, as an alloying element in aluminium; Lead, not exceeding 4% by weight, in copper alloy; Lead in high melting temperature type solder (that is, lead-based alloy containing 85% by weight or more lead); Electrical and electronic component containing lead in –– (a) glass or ceramic (other than dielectric ceramic in capacitor); or (b) glass or ceramic matrix compound; Lead in dielectric ceramic in capacitor for rated voltage of 125 V AC, 250 V DC or higher; Lead in bearing shell or bush for refrigerant- containing compressor for heating, ventilation, air conditioning or refrigeration application; Lead in white glass for optical application; Lead in filter glass or glass used for reflectance standards; Lead in printing ink for the application of enamel on glass; Lead in solder for –– (a) completing viable electrical connection between semiconductor die and carrier within integrated circuit flip chip package; (b) soldering to machined-through hole discoidal or planar array ceramic multilayer capacitor; or (c) soldering thin copper wire (with diameter not exceeding 100 μm) in power transformer; Lead compounds in paint Lead in soldering materials in mercury-free flat fluorescent lamp; Lead oxide in surface conduction electron emitter display used in structural element; Lead bound in crystal glass; Lead in cermet-based trimmer potentiometer element; Lead in plating layer of high-voltage diode on base of zinc borate glass body. Paint in which the total lead does not exceed 0.009% by weight of the paint; Paint in which the total lead exceeds 0.009% by weight of the paint, and which is — (a) copper-based anti-fouling paint or zinc- based anti-corrosion paint; (b) imported into or manufactured in Singapore, other than solely for export; and (c) in a container that is labelled in accordance with Part III of this Schedule.
Lewisites [Lewisite 1; Lewisite 2; Lewisite 3] // includes Lewisite 1: 2-Chlorovinyldichloroarsine; Lewisite 2: Bis(2-chlorovinyl)chloroarsine; Lewisite 3: Tris(2-chlorovinyl)arsine ; controlled from 21 Aug 2023
Long-chain perfluorocarboxylic acids (LC-PFCAs) (chain lengths at least C9 but not exceeding C21); their salts and related compounds [PFNA; PFDA; PFUnDA; PFDoDA] // controlled from 1 Aug 2025
Medium-chain chlorinated paraffins (chain lengths at least C14 but not exceeding C17) {85535-85-9} // controlled from 1 Aug 2025
Lead tetra-ethyl and similar lead containing compounds in petrol intended for use in Singapore as fuel for motor vehicles
Mercury compounds including inorganic mercury compounds, alkyl mercury compounds, alkyloxyalkyl and aryl mercury compounds, and other organic compounds of mercury
Mercury
Mercury or any mercury compound in controlled EEE // controlled from 1 Aug 2025 ; Exclusions: Controlled EEE containing mercury of not more than 0.1% maximum concentration value by weight of homogeneous material in controlled EEE.
Mercury or any mercury compound in batteries // Exclusions: Batteries (including batteries in button form) containing not more than 0.0005% by weight of mercury per cell.
Mercury or any mercury compound in cold cathode fluorescent lamps, and external electrode fluorescent lamps, used for electronic displays // controlled from 1 Aug 2025
Mercury or any mercury compound in the following electrical and electronic measuring devices // includes Melt pressure transducers; Melt pressure transmitters; Melt pressure sensors ; controlled from 1 Aug 2025 ; Exclusions: The following electrical and electronic measuring devices, if they are installed in large‑scale equipment or used for high precision measurement, where no suitable mercury free alternative is available: Melt pressure transducers Melt pressure transmitters Melt pressure sensors.
Mercury or any mercury compound in fluorescent lamps used primarily for general lighting purposes // controlled from 1 Aug 2025 ; Exclusions: Circular fluorescent lamps or other linear fluorescent lamps, if each lamp contains not more than 10 mg of mercury per lamp; Compact fluorescent lamps, if each lamp — (a) has a non‑integrated ballast and contains not more than 5 mg of mercury per lamp burner; or (b) has an integrated ballast, uses more than 30 W, and contains not more than 5 mg of mercury per lamp burner; Triband phosphor linear fluorescent lamps, if each lamp uses less than 60 W and contains not more than 5 mg of mercury per lamp.
Mercury or any mercury compound in high pressure mercury vapour lamps used primarily for general lighting purposes
Mercury or any mercury compound in strain gauges to be used in plethysmographs // controlled from 1 Aug 2025
Mercury or any mercury compound in switches and relays // controlled from 1 Aug 2025 ; Exclusions: Very high accuracy capacitance and loss measurement bridges and high frequency radio frequency switches and relays in monitoring and control instruments with a maximum mercury content of 20 mg per bridge, switch or relay, if they are used for research and development purposes.
Mercury or any mercury compound in the following non-electronic measuring devices:  large-scale equipment or those used for high // includes Barometers; Hygrometers; Manometers; Thermometers; Sphygmomanometers ; Exclusions: Non‑electronic measuring devices installed in precision measurement, where no suitable mercury‑free alternative is available.
Mercury or any mercury compound in mercury vacuum pumps // controlled from 1 Aug 2025
Mercury or any mercury compound in photographic film and paper // controlled from 1 Aug 2025
Mercury or any mercury compound in propellant for satellites and spacecraft // controlled from 1 Aug 2025
Mercury or any mercury compound in tyre balancers and wheel weights // controlled from 1 Aug 2025
Metanil yellow (sodium salt of metanilylazo-diphenylamine) // Exclusions: Dye-indicators used in laboratories
Methyl- (bis(diethylamino)methylene)phosphonamidoflu oridate [Novichok; A-242] // controlled from 21 Aug 2023
Methyl chloride {74-87-3}
Methyl mercaptan {74-93-1} // Exclusions: Substances containing less than 1%, weight in weight, of methyl mercaptan
Monomethyl-dibromodiphenyl methane
Monomethyl-dichloro-diphenyl methane
Monomethyltetrachloro diphenyl methane
N,N-Dialkyl (Me, Et, n-Pr or i-Pr) aminoethane-2-thiols and corresponding protonated salts // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of N,N-Dialkyl (Me, Et, n-Pr or i-Pr) aminoethane-2-thiols and corresponding protonated salts.
N,N-Dialkyl (Me, Et, n-Pr or i-Pr) aminoethyl-2-chlorides and corresponding protonated salts // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of N,N-Dialkyl (Me, Et, n-Pr or i-Pr) aminoethyl-2-chlorides and corresponding protonated salts, excluding 2-(N,N- Diisopropylamino)ethylchloride hydrochloride, and 2-(N,N-Diethylamino)ethylchloride hydrochloride.
Neonicotinoid compounds used as pesticides // Exclusions: Formulated products containing Imidacloprid approved for household use and belonging to Table 5 of the WHO Recommended Classification of Pesticides by Hazard.
Imidacloprid // listed under Neonicotinoid compounds used as pesticides; that group's exclusions apply
Niclofolan {10331-57-4}
Nicotine sulphate {65-30-5}
Nitric acid {7697-37-2} // Exclusions: Substances containing not more than 9%, weight in weight, of nitric acid.
Nitric oxide {10102-43-9}
Nitrobenzene {98-95-3} // Exclusions: Substances containing less than 0.1%, weight in weight, of nitrobenzene; Soaps containing less than 1%, weight in weight, of nitrobenzene; Polishes and cleansing agents.
Nitrogen mustards [HN1; HN2; HN3] // includes HN1: Bis(2-chloroethyl)ethylamine; HN2: Bis(2-chloroethyl)methylamine; HN3: Tris(2-chloroethyl)amine ; controlled from 21 Aug 2023
Nitrogen trifluoride {7783-54-2}
Nonylphenol and nonylphenol ethoxylates // controlled from 1 Mar 2023
O-Alkyl (≤C10, incl. cycloalkyl) alkyl (Me, Et, n-Pr or i-Pr)-phosphonofluoridates [Sarin; Soman; GB; GD] // includes Sarin: O-Isopropyl; methylphosphonofluoridate; Soman: O-Pinacolyl ; controlled from 21 Aug 2023
O-alkyl (H or ≤C10, incl. cycloalkyl) N-(1-(dialkyl(≤C10, incl. cycloalkyl)amino))alkylidene(H or ≤C10, incl. cycloalkyl) phosphoramidofluoridates and corresponding alkylated or protonated salts [Novichok; A-232; A-234] // controlled from 21 Aug 2023 ; includes O-n-Decyl N-(1-(di-n-decylamino)-n-; decylidene)phosphoramidofluoridate; Methyl (1-(diethylamino)ethylidene); phosphoramidofluoridate; Ethyl (1-(diethylamino)ethylidene); phosphoramidofluoridate
O-Alkyl (H or ≤C10, incl. cycloalkyl) O-2-dialkyl (Me, Et, n-Pr or i-Pr)-aminoethyl alkyl (Me, Et, n-Pr or i-Pr) phosphonites and corresponding alkylated or protonated salts [QL] // controlled from 21 Aug 2023 ; includes QL: O-Ethyl O-2-diisopropylaminoethyl; methylphosphonite
O-Alkyl (H or ≤C10, incl. cycloalkyl) S-2-dialkyl (Me, Et, n-Pr or i-Pr)-aminoethyl alkyl (Me, Et, n-Pr or i-Pr) phosphonothiolates and corresponding alkylated or protonated salts [VX] // controlled from 21 Aug 2023 ; includes VX: O-Ethyl S-2-diisopropylaminoethyl; methyl phosphonothiolate
Oleum
Orange II (sodium salt of p-(2-hydroxy-1- naphthylazo) benzenesulphonic acid) // Exclusions: Dye-indicators used in laboratories
Organic peroxides // Exclusions: Car puttys; Substances and preparations containing not more than 3%, weight in weight, of organic peroxides; Solutions of not more than 60%, weight in weight, of methyl ethyl ketone peroxides and total aggregate weight of less than 50 kilograms of such solutions.
Organo-tin compounds
Compounds of fentin // listed under Organo-tin compounds; that group's exclusions apply
Cyhexatin // listed under Organo-tin compounds; that group's exclusions apply
Tributyl tin compounds // listed under Organo-tin compounds; that group's exclusions apply
Ozone depleting substances // Exclusions: Products containing any ozone depleting substance other than the following products: (a) in the case of chlorofluorocarbons - (i) air-conditioners in vehicles registered on or after 1st January 1995 or intended for such vehicles; (ii) equipment for domestic or commercial refrigeration or air-conditioning installed on or after 1st January 1993, or heat pump equipment, which contains any chlorofluorocarbon substance as a refrigerant or in any insulating material of such equipment; (iii) refrigerators that have a compressor rating which exceeds one horsepower; (iv) non-pharmaceutical aerosol products; (v) insulation boards, panels or pipe covers; (vi) polystyrene sheets or finished products; (b) in the case of Halons, portable fire extinguishers; and (c) in the case of bromotrifluoromethane, fire protection systems with building plans approved after 17th June 1991 and installed after 31st December 1991.
Chlorofluorocarbons // listed under Ozone depleting substances; that group's exclusions apply
Chloroheptafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Chloropentafluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Chlorotrifluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorodifluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorohexafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorotetrafluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Heptachlorofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Hexachlorodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Pentachlorofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Pentachlorotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tetrachlorodifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Tetrachlorotetrafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Trichlorofluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Trichloropentafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Trichlorotrifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Halons // listed under Ozone depleting substances; that group's exclusions apply
Bromochlorodifluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Bromochloromethane // listed under Ozone depleting substances; that group's exclusions apply
Bromotrifluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Dibromotetrafluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Hydrochlorofluorocarbons // listed under Ozone depleting substances; that group's exclusions apply
1,1-dichloro-1-fluoro-ethane // listed under Ozone depleting substances; that group's exclusions apply
1,1-dichloro-2,2,3,3,3-pentafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
1,3-dichloro-1,2,2,3,3-pentafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
1-chloro-1,1-difluoro-ethane // listed under Ozone depleting substances; that group's exclusions apply
Chlorodifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Chlorodifluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Chlorodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Chlorofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Chlorofluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Chlorofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Chlorohexafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Chloropentafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Chlorotetrafluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Chlorotetrafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Chlorotrifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Chlorotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorodifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorofluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dichloropentafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorotetrafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorotrifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Dichlorotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Hexachlorofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Pentachlorodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Pentachlorofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tetrachlorodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tetrachlorofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Tetrachlorofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tetrachlorotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Trichlorodifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Trichlorodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Trichlorofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Trichlorofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Trichlorotetrafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Trichlorotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Hydrobromofluorocarbons // listed under Ozone depleting substances; that group's exclusions apply
Bromodifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Bromodifluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Bromodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Bromofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Bromofluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Bromofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Bromohexafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Bromopentafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Bromotetrafluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Bromotetrafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Bromotrifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Bromotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dibromodifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Dibromodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dibromofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Dibromofluoromethane // listed under Ozone depleting substances; that group's exclusions apply
Dibromofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dibromopentafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dibromotetrafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Dibromotrifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Dibromotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Hexabromofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Pentabromodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Pentabromofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tetrabromodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tetrabromofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Tetrabromofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tetrabromotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tribromodifluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Tribromodifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tribromofluoroethane // listed under Ozone depleting substances; that group's exclusions apply
Tribromofluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tribromotetrafluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Tribromotrifluoropropane // listed under Ozone depleting substances; that group's exclusions apply
Carbon tetrachloride [CCl4] // listed under Ozone depleting substances; that group's exclusions apply
1,1,1-trichloroethane (methyl chloroform) [methyl chloroform] // listed under Ozone depleting substances; that group's exclusions apply
Methyl bromide {74-83-9} // listed under Ozone depleting substances; that group's exclusions apply
Р-alkyl (H or ≤C10, incl. cycloalkyl) N-(1-(dialkyl(≤C10, incl. cycloalkyl)amino))alkylidene(H or ≤C10, incl. cycloalkyl) phosphonamidic fluorides and corresponding alkylated or protonated salts [Novichok; A-230] // controlled from 21 Aug 2023 ; includes N-(1-(di-n-decylamino)-n-decylidene)-P-; decylphosphonamidic fluoride; Methyl-(1-(diethylamino)ethylidene); phosphonamidofluoridate
Paraquat; its salts {4685-14-7} // controlled from 27 Feb 2026
Pentadecafluorooctanoic acid (PFOA), its salts and related compounds [PFOA]
Perchloromethyl mercaptan {594-42-3} // Exclusions: Substances containing less than 1%, weight in weight, of perchloromethyl mercaptan
Perfluorohexane sulfonic acid (PFHxS); its salts and related compounds [PFHxS]
Perfluorooctane sulfonic acid (PFOS) [PFOS]
PFIB: 1,1,3,3,3-Pentafluoro-2- (trifluoromethyl)-1-propene // controlled from 21 Aug 2023
Phenols // Exclusions: Preparations containing less than 1%, weight in weight, of phenols; Phenols which are intended for the treatment of human ailments and other medical purposes; Soaps for washing; Tar (coal or wood), crude or refined; Photographic solutions containing hydroquinone in individual containers containing not more than 15 kilograms each of such solutions and of aggregate weight of not more than 500 kilograms of such solutions.
Catechol // listed under Phenols; that group's exclusions apply
Cresol // listed under Phenols; that group's exclusions apply
Hydroquinone // listed under Phenols; that group's exclusions apply
Octyl phenol // listed under Phenols; that group's exclusions apply
Phenol // listed under Phenols; that group's exclusions apply
Resorcinol // listed under Phenols; that group's exclusions apply
Phosgene {75-44-5}
Phosphides
Phosphine {7803-51-2}
Phosphoric acid {7664-38-2} // Exclusions: Substances containing not more than 50%, weight in weight, of phosphoric acid.
Phosphorus compounds used as pesticides (insecticides, acaricides, etc.) // Exclusions: Acephate; Bromophos; Iodofenphos; Malathion; Pirimiphos-methyl; Temephos; Tetrachlorvinphos; Preparations containing not more than 0.5%, weight in weight, of dichlorvos and not containing any other phosphorus compound; Materials impregnated with dichlorvos and not containing any other phosphorus compound for slow release; Preparations containing not more than 1%, weight in weight, of azamethiphos and not containing any other phosphorus compound.
Chlorpyrifos {2921-88-2} // listed under Phosphorus compounds used as pesticides (insecticides, acaricides, etc.), which includes but is not limited to; that group's exclusions apply ; controlled from 27 Feb 2026
Methamidophos // listed under Phosphorus compounds used as pesticides (insecticides, acaricides, etc.), which includes but is not limited to; that group's exclusions apply
Methyl-parathion // listed under Phosphorus compounds used as pesticides (insecticides, acaricides, etc.), which includes but is not limited to; that group's exclusions apply
Monocrotophos // listed under Phosphorus compounds used as pesticides (insecticides, acaricides, etc.), which includes but is not limited to; that group's exclusions apply
Parathion // listed under Phosphorus compounds used as pesticides (insecticides, acaricides, etc.), which includes but is not limited to; that group's exclusions apply
Phosphamidon // listed under Phosphorus compounds used as pesticides (insecticides, acaricides, etc.), which includes but is not limited to; that group's exclusions apply
Trichlorfon // listed under Phosphorus compounds used as pesticides (insecticides, acaricides, etc.), which includes but is not limited to; that group's exclusions apply
Phosphorus oxybromide {7789-59-5}
Phosphorus oxychloride {10025-87-3}
Phosphorus pentabromide {7789-69-7}
Phosphorus pentachloride {10026-13-8}
Phosphorus pentafluoride {7647-19-0}
Phosphorus trichloride {7719-12-2}
Polybrominated biphenyls
Polybrominated biphenyls in controlled EEE // Exclusions: Controlled EEE containing polybrominated biphenyls not exceeding 0.1% maximum concentration value by weight of homogeneous material in controlled EEE.
Polybrominated diphenyl ethers (PBDEs)
Polybrominated diphenyl ethers in controlled EEE // Exclusions: Controlled EEE containing polybrominated diphenyl ethers not exceeding 0.1% maximum concentration value by weight of homogeneous material in controlled EEE.
Polychlorinated biphenyls
Polychlorinated terphenyls
Polychlorinated naphthalenes
Potassium hydroxide {1310-58-3} // Exclusions: Substances containing not more than 17%, weight in weight, of potassium hydroxide; Accumulators; Batteries.
Prochloraz {67747-09-5}
Pyrethroid compounds used as pesticides // Exclusions: Formulated products containing Fenvalerate approved for household use and belonging to Table 5 of the WHO Recommended Classification of Pesticides by Hazard.
Fenvalerate // listed under Pyrethroid compounds used as pesticides; that group's exclusions apply
Lambda-cyhalothrin // listed under Pyrethroid compounds used as pesticides; that group's exclusions apply
Quinuclidin-3-ol {1619-34-7} // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of quinuclidin-3-ol.
Ricin {9009-86-3} // controlled from 21 Aug 2023
Saxitoxin {35523-89-8} // controlled from 21 Aug 2023
Short-chain chlorinated paraffins
Sodium azide {26628-22-8} // Exclusions: Air bag devices in motor vehicles
Sodium hydroxide {1310-73-2} // Exclusions: Substances containing not more than 17%, weight in weight, of sodium hydroxide; Made-up formulated preparations either liquid or solid for biochemical tests.
Sulphur in diesel (fuel for use in Singapore) // Exclusions: Diesel with sulphur content 0.001% or less by weight
Sulphur in petrol (fuel for use in Singapore) // Exclusions: Petrol with sulphur content 0.005% or less by weight
Sulphur tetrafluoride {7783-60-0}
Sulphur trioxide {7446-11-9}
Sulphuric acid // Exclusions: Substances containing not more than 9%, weight in weight, of sulphuric acid; Accumulators; Batteries; Fire extinguishers; Photographic developers containing not more than 20%, weight in weight, of sulphuric acid.
Sulphuryl chloride {7791-25-5}
Sulphuryl fluoride {2699-79-8}
Tetraethyl lead, tetramethyl lead and similar lead containing compounds
Thallium; its salts {7440-28-0}
Thiodiglycol: Bis(2-hydroxyethyl)sulfide {111-48-8} // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of thiodiglycol: Bis(2-hydroxyethyl)sulfide.
Thionyl chloride {7719-09-7} // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of thionyl chloride.
Titanium tetrachloride {7550-45-0}
Triethanolamine {102-71-6} // controlled from 21 Aug 2023 ; Exclusions: Substances containing not more than 30%, weight in weight, of triethanolamine.
Tris(2,3-dibromo-1-propyl)phosphate
Tungsten hexafluoride {7783-82-6}
UV-328 {25973-55-1} // controlled from 1 Mar 2023
`},
{
  id: "mda",
  short: "MDA",
  tag: "Controlled drugs",
  name: "Misuse of Drugs Act",
  law: "Misuse of Drugs Act 1973: First Schedule (controlled drugs), Third Schedule (controlled substances/precursors), Fourth Schedule (specified drugs)",
  authority: "Central Narcotics Bureau",
  source: "https://sso.agc.gov.sg/Act/MDA1973",
  checked: "2026-12-28 (First Schedule from 2020 Rev. Ed. with later amendments to 1 Jun 2026; Third Schedule from CNB Circular 9, 29 Nov 2024)",
  coverage: "Partial: some Class A entries named only by chemical description are missing. Class A also covers listed drugs' salts, esters, isomers and many structural families. Check SSO for anything not found.",
  data: `
## Class A controlled drug (First Schedule Part 1) | A
Acetorphine
Acetylmethadol
Allylprodine
Alphacetylmethadol
Alphameprodine
Alphamethadol
Alphaprodine
Amphetamine [speed]
Anileridine
Benzethidine
Benzylmorphine
BZP [benzylpiperazine]
Betacetylmethadol
Betameprodine
Betamethadol
Betaprodine
Bezitramide
DOB
2C-B
Buprenorphine [Subutex]
Cannabinol
Cannabis [marijuana; ganja; weed]
Cathinone [khat]
Clonitazene
Coca leaf
Cocaine
Codoxime
Desomorphine [krokodil]
Dextromoramide
Lisdexamfetamine [lisdexamphetamine]
Diamorphine [heroin]
Diampromide
2-Oxo-3-hydroxy-LSD
Diethylthiambutene
Difenoxin
Dihydroetorphine
Dihydromorphine
Dimenoxadole
Dimepheptanol
DOM [STP]
DMA
MDMA [ecstasy]
Dimethylthiambutene
Dioxaphetyl butyrate
Diphenoxylate
Dipipanone
Drotebanol
Ecgonine
DOET
MDEA [MDE; Eve]
Ethylmethylthiambutene
Eticyclidine
Etonitazene
Etorphine
Etoxeridine
Furethidine
GHB [gamma-hydroxybutyrate]
Hydrocodone
Hydromorphinol
Hydromorphone
Hydroxypethidine
Isomethadone
Ketamine
Ketobemidone
Levomethorphan
Levomoramide
Levophenacylmorphan
Levorphanol
Lysergamide
LSD [lysergide]
LSZ
ALD-52
AL-LAD
ETH-LAD
PRO-LAD
1P-LSD
1B-LSD
1cP-LSD
Mescaline
Metazocine
Methadone
Methamphetamine [ice; meth; syabu]
MMDA
4-Methoxyamphetamine [PMA]
MBDB
N-Hydroxy MDA
MDA
Methyldesorphine
Methyldihydromorphine
4-Methylthioamphetamine [4-MTA]
Metopon
Monoacetylmorphine [6-MAM]
Morpheridine
Morphine
Morphine N-oxide
Myrophine
Nicomorphine
Noracymethadol
Norbuprenorphine
Norketamine
Norlevorphanol
Normethadone
Normorphine
Norpipanone
Opium
Oxycodone
Oxymorphone
Pethidine [meperidine]
Phenadoxone
Phenampromide
Phenazocine
Phenomorphan
Phenoperidine
PEPAP
Piminodine
Piritramide
Poppy-straw
Proheptazine
Properidine
Psilocybine [psilocybin; magic mushrooms]
Racemethorphan
Racemoramide
Racemorphan
Rolicyclidine
Tapentadol
Tenocyclidine
Oripavine
Thebacon
Thebaine
Tilidine
TFMPP
Trimeperidine
Fentanyl and analogues [fentanyl] // Class A para 7 covers fentanyl analogues
Acetylfentanyl
Acryloylfentanyl
Alfentanil
Alpha-methyl fentanyl
Alpha-methyl fentanyl acetanilide
Alpha-methylthiofentanyl
Benzyl fentanyl
Beta-hydroxy fentanyl
Beta-hydroxy-3-methyl fentanyl
Butyryl fentanyl
Carfentanil
Crotonylfentanyl
Cyclopropylfentanyl
4-Fluorobutyrfentanyl
2-Fluorofentanyl
3-Fluorofentanyl
4-Fluorofentanyl
4-Fluoroisobutyrfentanyl
Furanyl fentanyl
Lofentanil
Methoxyacetylfentanyl
4-Methoxybutyrfentanyl
3-Methyl fentanyl
3-Methylthiofentanyl
Ocfentanil
Remifentanil
Sufentanil
Tetrahydrofuranyl fentanyl
Thiafentanil
Thiofentanyl
Valerylfentanyl
JWH-184
JWH-175
JWH-369
JWH-307
JWH-368
JWH-147
JWH-031
JWH-370
JWH-309
JWH-145
JWH-030
JWH-176
CP55,940 [CP-55940]
CP47,497 [CP-47497]
BMDP
N-Butylbutylone
N-Cyclohexylmethylone [Cyputylone]
Dibutylone
bk-MDDMA
Dipentylone
Eutylone
Ephylone
Ethylone
N-Isopropylbutylone
Butylone
Pentylone
Methylone
MDPBP
3,4-MDPHP
MDPV
MDPPP
Benzedrone
4-BEC
4-BMC
N-Butylhexedrone
4-Chloro-N,N-dimethylcathinone
4-CEC
3-CMC
4-CMC
Amfepramone [diethylpropion]
Metamfepramone
3,4-DMMC
4-Ethylethcathinone
4-FEC
4-MEAPP
4-MEC
N-Ethylbuphedrone
N-Ethylhexedrone
N-Ethylpentedrone
Ethcathinone
4-EMC
4-Fluoro-3-methyl-alpha-PVP
4-FMC
4-Fluoro-PHP
4-Fluoro-alpha-PVP
Methedrone
MOPPP
alpha-PiHP
4-Me-MABP
Buphedrone
Pentedrone
Methcathinone
3-MMC
Mephedrone [4-MMC]
MPBP
MPHP
Pyrovalerone
4-MePPP
alpha-PBP
alpha-PHP
alpha-PVP [flakka]
alpha-PPP
Naphyrone
alpha-PVT
bk-2C-B
ADB-INACA
ADB-5-Bromo-INACA
4-APB
5-APB
6-APB
7-APB
4-APDB
5-APDB
6-APDB
7-APDB
5-EAPB
MBZP
N-Methyl-4,4-difluoromodafinil
25B-NBOMe
25B-NBOH
Bromadoline
N-Methyl bromadoline
Brorphine
Butonitazene
17-Carboxy-16,17-dihydromitragynine
16-Carboxymitragynine
DOC
2C-C
25C-NBOMe
25C-NBOH
Cumyl-CB-MeGACLONE
MT-45
BZO-CHMOXIZID
CH-PIATA
17-O-Desmethyl-16,17-dihydromitragynine
9-O-Desmethylmitragynine
U-77891
3,4-DCMP
AH-7921
U-47700
Isotonitazene
Metonitazene
Protonitazene
2-Aminoindane [2-AI]
MDAI
5-IAI
25H-NBOMe
2C-H
25H-NBOH
N,N-Dimethylamphetamine
Diphenylprolinol
Diphenidine
Desoxypipradrol [2-DPMP]
Etodesnitazene
Etonitazepipne
Etonitazepyne
3-FEA
Norisotonitazene
3-MeO-PCE
2-FDCNEK
Deschloro-N-ethyl-ketamine
Ethylphenidate
2-FDCK
4-Fluoromethylphenidate
5F-BZO-POXIZID
5-Fluoro-cumyl-PEGACLONE
3F-Phenmetrazine
4-FPP
4-FA [4-fluoroamphetamine]
BZO-HEXOXIZID
HU-210
HU-211
7-Hydroxymitragynine
5-IT
25I-NBOMe
2C-I
25I-NBOH
Mexedrone
Metonitazepyne
3-MeO-PCP
Methoxetamine [MXE]
2-MXP
Methoxphenidine
5-MAPB
4-FMA
MDMB-INACA
PMMA
MDMB-5-Me-INACA
4,4'-DMAR
4-MMA
2-Methyl-AP-237 [2-methyl buccinazine]
MPPP
Methiopropamine
5-Methyl-MDA
Mitragynine [kratom]
CB-13
BZO-POXIZID
MDA-19
Deschloroketamine
alpha-D2PV
Cumyl-PEGACLONE
SGT-151
Protonitazepyne
N-desethyl etonitazene [2-(4-Ethoxybenzyl)-N-ethyl-5-nitro-1H-benzimidazole-1-ethanamine] // includes its ethylamino structural isomer and their ethoxy and nitro positional isomers; listed 1 Jun 2026
N-pyrrolidino isotonitazene [isotonitazepyne] // includes its isopropoxy structural isomers and their positional isomers; listed 1 Jun 2026
Salvinorin A [Salvia divinorum]
TMA-2
4-AcO-DiPT
4-AcO-DMT
5-Bromo-DMT
5-Chloro-AMT
5-Fluoro-DMT
5-Fluoro-AMT
4-HO-DET
4-HO-DiPT
Psilocin
4-HO-MET
4-HO-MiPT
4-HO-AMT
5-HO-NMT
Bufotenine
5-MeO-DALT
5-MeO-DET
5-MeO-DiPT
5-MeO-DMT
5-MeO-DPT
5-MeO-EiPT
5-MeO-EPT
5-MeO-AET
5-MeO-MiPT
5-MeO-AMT
5-MeO-NMT
4-Methyl-AET
DiPT
DMT [dimethyltryptamine]
DPT
DET
Etryptamine
AMT
NMT
5-Methyltryptamine
5,6-Dimethoxy-DiPT
5-Benzyloxytryptamine
5-Bromotryptamine
5-Chlorotryptamine
5-Fluorotryptamine
THJ-018
THJ-2201
UR-144
XLR-11
FUB-144
FUBIMINA
AM-2232
AM-2201
MAM-2201
AM-1235
AM-694
AM-679
AM-1220
AM-1241
AM-1248
AM-2233
JWH-011
JWH-015
JWH-018 [K2; spice]
JWH-019
JWH-020
JWH-022
JWH-072
JWH-073
JWH-081
JWH-122
JWH-200
JWH-201
JWH-203
JWH-210
JWH-250
JWH-251
JWH-302
JWH-398
RCS-4
RCS-8
Pravadoline
AB-001
APINACA [AKB48]
APICA
STS-135
SGT-37
5F-AKB48
ADB-PINACA
ADBICA
ADB-FUBINACA
ADB-CHMINACA
ADB-BUTINACA
5F-ADB
AB-CHMINACA
AB-FUBINACA
AB-FUBICA
AB-PINACA
PX-1
PX-2
PX-3
APP-CHMINACA
EMB-FUBINACA
AEB-FUBINACA
FUB-AEB
5F-EDMB
5F-AEB
CBM-2201
5F-NNEI
MN-24F
Cumyl-PICA
Cumyl-PINACA
Cumyl-4CN-BINACA
SGT-78
MDMB-BUTINACA
MDMB-CHMINACA
MA-CHMINACA
MDMB-CHMICA
MMB-CHMICA
MDMB-4en-PINACA
MDMB-FUBINACA
MMB-FUBINACA
AMB-FUBINACA [FUB-AMB]
AMB-FUBICA
4F-MDMB-BINACA
5F-MDMB-PINACA
5F-AMB
5F-MDMB-PICA
5F-MDMB-2201
MPHP-2201
4F-MDMB-BICA
EMB-2201
5-Fluoro-SDB-005
NM-2201
CBL-2201
SDB-005
BB-22
QUCHIC
5F-PB-22
PB-22
QUPIC
## Class B controlled drug (First Schedule Part 2) | B
Acetyldihydrocodeine
Codeine
Dextropropoxyphene
Dihydrocodeine
Ethylmorphine
Fenetylline [Captagon]
Methylphenidate [Ritalin]
Nicocodine
Nicodicodine
Norcodeine
Phencyclidine [PCP; angel dust]
Phenmetrazine
Pholcodine
Propiram
Zipeprol
## Class C controlled drug (First Schedule Part 3) | C
Benzphetamine
Chlorphentermine
Flunitrazepam [Rohypnol]
Mecloqualone
Mephentermine
Methaqualone [Quaalude]
Nimetazepam [Erimin 5]
Phendimetrazine
Pipradrol
Secobarbital
Triazolam
Butomidate
Isobutomidate
sec-Butomidate
tert-Butomidate
Etomidate
Isopropoxate
Metomidate
Propoxate
Trifluoro-etomidate
## Specified drug (Fourth Schedule) | Sp
Amphetamine
MDMA
Buprenorphine
Cannabinol
Cannabinol derivatives [THC]
Cannabis
Cocaine
Diamorphine [heroin]
Ecgonine
MDEA
Ketamine
Methamphetamine
MDA
Monoacetylmorphine
Morphine
Nimetazepam
Norbuprenorphine
Norketamine
Opium
## Controlled substance, precursor (Third Schedule Part 1) | 3-1
Acetic anhydride {108-24-7}
Alpha-phenylacetoacetamide [APAA]
Alpha-phenylacetoacetonitrile [APAAN]
N-Acetylanthranilic acid [2-acetamidobenzoic acid] {89-52-1}
4-Anilino-N-phenethylpiperidine [ANPP]
3-(1,3-Benzodioxol-5-yl)-2-methyl-2-oxiranecarboxylic acid [PMK glycidic acid] // and methyl, ethyl, propyl, isopropyl, butyl, 2-methylpropyl, butan-2-yl, tert-butyl esters
2-Methyl-3-phenyl-2-oxiranecarboxylic acid [BMK glycidic acid] // and methyl, ethyl, propyl, isopropyl, butyl, 2-methylpropyl, butan-2-yl, tert-butyl esters
Ephedrine and its salts {299-42-3} // incl. medicaments containing ephedrine
Ergometrine and its salts [ergonovine]
Ergotamine and its salts
Isosafrole {120-58-1}
Lysergic acid and its salts {82-58-6}
Methyl alpha-phenylacetoacetate [MAPA]
Norephedrine and its salts [phenylpropanolamine] // incl. medicaments containing norephedrine
Norpseudoephedrine and its salts [cathine]
N-Phenethyl-4-piperidone [NPP]
Phenylacetone [P2P; BMK; 1-phenyl-2-propanone] {103-79-7}
1-(1,3-Benzodioxol-5-yl)propan-2-one [PMK; MDP2P; piperonyl methyl ketone] {4676-39-5}
Norfentanyl [N-phenyl-N-(piperidin-4-yl)propionamide]
N-Phenylpiperidin-4-amine [4-AP; 4-anilinopiperidine]
Phenylacetic acid and its salts {103-82-2}
Piperidin-4-one [4-piperidone]
Piperonal [heliotropin] {120-57-0}
Potassium permanganate {7722-64-7}
Pseudoephedrine and its salts {90-82-4} // incl. medicaments containing pseudoephedrine
Safrole {94-59-7}
Sassafras oil
tert-Butyl 4-oxo-1-piperidinecarboxylate [1-Boc-4-piperidone]
tert-Butyl 4-(phenylamino)piperidine-1-carboxylate [1-Boc-4-AP]
## Controlled substance, solvent/reagent (Third Schedule Part 2) | 3-2
Acetone {67-64-1}
Anthranilic acid and its salts {118-92-3}
Diethyl ether [ethyl ether; ether] {60-29-7}
Hydrochloric acid [hydrogen chloride] {7647-01-0}
Methyl ethyl ketone [2-butanone; MEK] {78-93-3}
Piperidine and its salts {110-89-4}
Sulphuric acid [sulfuric acid; oleum] {7664-93-9}
Toluene [toluol] {108-88-3}
`},
{
  id: "poisons",
  short: "PA",
  tag: "Poisons",
  name: "Poisons Act Poisons List",
  law: "Poisons Act 1938, Schedule (Poisons List)",
  authority: "Health Sciences Authority",
  source: "https://sso.agc.gov.sg/Act/PA1938",
  checked: "",
  coverage: "Not loaded: the Poisons List (well over 1,000 mainly pharmaceutical entries) has not been imported yet. Check the Schedule on SSO directly.",
  data: ``
}
];
