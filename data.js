// Regulatory list library. One block per list.
// Entry line format:  Name [synonym; synonym] {CAS; CAS} // note
// "## Heading" sets the classification for the lines below it.
// To update a list: edit its lines, then update `checked` and `source`.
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
  name: "NEA Hazardous Substances",
  law: "Environmental Protection and Management Act (EPMA) Second Schedule / EPM (Hazardous Substances) Regulations",
  authority: "National Environment Agency",
  source: "https://www.nea.gov.sg/our-services/pollution-control/chemical-safety/hazardous-substances",
  checked: "2026-12-14 (built from NEA Table 1 as at Oct 2014 plus NEA Annex I dated 17 Jul 2026)",
  coverage: "Partial: NEA's current Table 1 could not be downloaded. NEA also controls the CWC Schedule 1-3 chemicals. Many entries have concentration exclusions: check NEA Table 1.",
  data: `
## Controlled hazardous substance (EPMA) | HS
1,2-Dibromoethane [EDB; ethylene dibromide] {106-93-4}
Acetic acid {64-19-7} // excl. <=80% w/w
Acetic anhydride {108-24-7}
Acetyl bromide {506-96-7}
Alachlor {15972-60-8}
Allyl isothiocyanate {57-06-7}
Alkali metal bifluorides; ammonium bifluoride; potassium fluoride; sodium fluoride; potassium silicofluoride; sodium silicofluoride; silicofluoric acid
Amitrole {61-82-5}
Ammonia {7664-41-7}
Ammonium chlorate {10192-29-7}
Anionic surface active agents
Antimony pentachloride {7647-18-9}
Antimony trihydride [stibine] {7803-52-3}
Arsenical substances [arsenic]
Arsine {7784-42-1}
Asbestos
Boric acid; sodium borate [borax] {10043-35-3}
Boron tribromide {10294-33-4}
Boron trichloride {10294-34-5}
Boron trifluoride {7637-07-2; 13319-75-0}
Bromine; bromine solutions {7726-95-6}
Cadmium-containing silver brazing alloy
Captafol {2425-06-1}
Carbamates
Carbon monoxide [CO] {630-08-0}
Carbon tetrafluoride {75-73-0}
Chlorinated hydrocarbons (used as pesticides)
Chlorine {7782-50-5}
Chlorine trifluoride {7790-91-2}
Chlorobenzenes
Chlorophenols
Chlorophenoxyacids
Chloropicrin {76-06-2}
Chlorosilanes
Chlorosulphonic acid [chlorosulfonic acid] {7790-94-5}
Chlorpyrifos {2921-88-2}
Chromic acid {7738-94-5}
Cyanides [sodium cyanide; potassium cyanide]
Dechlorane Plus {13560-89-9}
Diborane {19287-45-7}
Dibromochloropropane [DBCP] {96-12-8}
Dicofol {115-32-2}
Diethyl sulphate [diethyl sulfate] {64-67-5}
Dinitro-ortho-cresol and its salts [DNOC]
Dinosam {4097-36-3}
Dinoseb {88-85-7}
Diquat
Drazoxolon {5707-69-7}
Dustable powder formulations
Endothal {145-73-3; 28874-46-6; 129-67-9}
Epichlorohydrin {106-89-8}
Ethyl mercaptan [ethanethiol] {75-08-1}
Ethylene dichloride [1,2-dichloroethane] {107-06-2}
Ethylene imine [aziridine] {151-56-4}
Ethylene oxide {75-21-8}
Ferric chloride {7705-08-0}
Fipronil {120068-37-3}
Fluorine {7782-41-4}
Fluoroacetamide {640-19-7}
Formaldehyde [formalin] {50-00-0}
Formetanate {22259-30-9}
Formic acid {64-18-6}
Germane {7782-65-2}
Hexabromocyclododecane [HBCD; HBCDD] {3194-55-6; 25637-99-4; 134237-50-6; 134237-51-7; 134237-52-8}
Hydrazine {302-01-2}
Hydrochloric acid; hydrogen chloride {7647-01-0}
Hydrofluoric acid; hydrogen fluoride [HF] {7664-39-3}
Hydrogen cyanide; hydrocyanic acid [HCN] {74-90-8}
Hydrogen selenide {7783-07-5}
Iprodione {36734-19-7}
Isocyanates [MIC; methyl isocyanate; TDI; MDI]
Lead compounds in paint
Long-chain perfluorocarboxylic acids, salts and related compounds [LC-PFCA; PFNA; PFDA; PFUnDA; PFDoDA; PFTrDA; PFTDA] {375-95-1; 335-76-2; 2058-94-8; 307-55-1; 72629-94-8; 376-06-7}
Medium-chain chlorinated paraffins [MCCP] {85535-85-9}
Mercury and its compounds [mercury in batteries, lamps, thermometers] {7439-97-6}
Metanil yellow
Methyl bromide [bromomethane] {74-83-9}
Methyl chloride [chloromethane] {74-87-3}
Methyl mercaptan [methanethiol] {74-93-1}
Monomethyl-tetrachloro-diphenyl methane
Monomethyl-dichloro-diphenyl methane
Monomethyl-dibromo-diphenyl methane
Neonicotinoid compounds
Niclofolan {10331-57-4}
Nicotine sulphate {65-30-5}
Nitric acid {7697-37-2}
Nitric oxide {10102-43-9}
Nitrobenzene {98-95-3}
Nitrogen trifluoride {7783-54-2}
Nonylphenol and nonylphenol ethoxylates
Oleum; sulphuric acid [fuming sulfuric acid] {8014-95-7; 7664-93-9}
Orange II
Organic peroxides
Organo-tin compounds [tributyltin]
Ozone depleting substances [CFC; HCFC; halon]
Paraquat {4685-14-7}
Perchloromethyl mercaptan {594-42-3}
Perfluorohexane sulfonic acid, salts and related compounds [PFHxS] {355-46-4}
Perfluorooctane sulfonate [PFOS] {1763-23-1}
Perfluorooctanoic acid, salts and related compounds [PFOA] {335-67-1}
Phenols
Phosgene {75-44-5}
Phosphides [aluminium phosphide; zinc phosphide]
Phosphine {7803-51-2}
Phosphoric acid {7664-38-2}
Phosphorus compounds used as pesticides [organophosphates]
Phosphorus oxybromide {7789-59-5}
Phosphorus oxychloride {10025-87-3}
Phosphorus pentabromide {7789-69-7}
Phosphorus pentachloride {10026-13-8}
Phosphorus pentafluoride {7647-19-0}
Phosphorus trichloride {7719-12-2}
Polybrominated biphenyls [PBB]
Polybrominated diphenyl ethers [PBDE]
Polychlorinated biphenyls [PCB]
Polychlorinated terphenyls [PCT]
Potassium hydroxide [caustic potash] {1310-58-3}
Prochloraz {67747-09-5}
Pyrethroid compounds
Sodium azide {26628-22-8}
Sodium hydroxide [caustic soda] {1310-73-2}
Sulphur tetrafluoride [sulfur tetrafluoride] {7783-60-0}
Sulphur trioxide [sulfur trioxide] {7446-11-9}
Sulphuryl chloride [sulfuryl chloride] {7791-25-5}
Sulphuryl fluoride [sulfuryl fluoride] {2699-79-8}
Tetraethyl lead, tetramethyl lead and similar lead compounds {78-00-2; 75-74-1}
Thallium {7440-28-0}
Titanium tetrachloride {7550-45-0}
Tris(2,3-dibromo-1-propyl)phosphate
Tungsten hexafluoride {7783-82-6}
UV-328 {25973-55-1}
`},
{
  id: "mda",
  short: "MDA",
  tag: "Controlled drugs",
  name: "Misuse of Drugs Act",
  law: "Misuse of Drugs Act 1973: First Schedule (controlled drugs), Third Schedule (controlled substances/precursors), Fourth Schedule (specified drugs)",
  authority: "Central Narcotics Bureau",
  source: "https://sso.agc.gov.sg/Act/MDA1973",
  checked: "2026-12-14 (First Schedule from 2020 Rev. Ed. with later amendments; Third Schedule from CNB Circular 9, 29 Nov 2024)",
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
