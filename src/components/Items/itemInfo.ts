export type IItemType =
  'Helm' |
  'Circlet' |
  'Barbarian Helm' |
  'Druid Helm' |
  'Armor' |
  'Shield' |
  'Paladin Shield' |
  'Shrunken Head' |
  'Grimoire' |
  'Belt' |
  'Boots' |
  'Gloves' |
  'One-Handed Sword' |
  'Two-Handed Sword' |
  'Dagger' |
  'Axe' |
  'Polearm' |
  'Spear' |
  'Amazon Spear' |
  'Club' |
  'Mace' |
  'Hammer' |
  'Scepter' |
  'Staff' |
  'Sorceress Orb' |
  'Wand' |
  'Assassin Katar' |
  'Bow' |
  'Amazon Bow' |
  'Crossbow' |
  'Javelin' |
  'Amazon Javelin' |
  'Throwing';
export const itemTypes: IItemType[] = [
  'Helm',
  'Circlet',
  'Barbarian Helm',
  'Druid Helm',
  'Armor',
  'Shield',
  'Paladin Shield',
  'Shrunken Head',
  'Grimoire',
  'Belt',
  'Boots',
  'Gloves',
  'One-Handed Sword',
  'Two-Handed Sword',
  'Dagger',
  'Axe',
  'Polearm',
  'Spear',
  'Amazon Spear',
  'Club',
  'Mace',
  'Hammer',
  'Scepter',
  'Staff',
  'Sorceress Orb',
  'Wand',
  'Assassin Katar',
  'Bow',
  'Amazon Bow',
  'Crossbow',
  'Javelin',
  'Amazon Javelin',
  'Throwing'
] as const;

export type TArmorWeight = 'Light' | 'Medium' | 'Heavy';
export const armorWeights: TArmorWeight[] = ['Light', 'Medium', 'Heavy'] as const;

export interface IItemInfo {
  type: IItemType;
  normal: string;
  exceptional: string;
  elite: string;
  // File in src/assets/items/ (one shared image per tier block, from d2r.world)
  image: string;
  shieldArmorWeight?: TArmorWeight;
};

export const itemBases: IItemInfo[] = [
  // Helm
  { type: "Helm", normal: "Cap", exceptional: "War Hat", elite: "Shako", image: "cap_hat.jpg" },
  { type: "Helm", normal: "Skull Cap", exceptional: "Sallet", elite: "Hydraskull", image: "skull_cap.jpg" },
  { type: "Helm", normal: "Helm", exceptional: "Casque", elite: "Armet", image: "helm.jpg" },
  { type: "Helm", normal: "Full Helm", exceptional: "Basinet", elite: "Giant Conch", image: "full_helm.jpg" },
  { type: "Helm", normal: "Great Helm", exceptional: "Winged Helm", elite: "Spired Helm", image: "great_helm.jpg" },
  { type: "Helm", normal: "Mask", exceptional: "Death Mask", elite: "Demonhead", image: "mask.jpg" },
  { type: "Helm", normal: "Crown", exceptional: "Grand Crown", elite: "Corona", image: "crown.jpg" },
  { type: "Helm", normal: "Bone Helm", exceptional: "Grim Helm", elite: "Bone Visage", image: "bone_helm.jpg" },

  // Circlet
  { type: "Circlet", normal: "Circlet / Coronet", exceptional: "Tiara", elite: "Diadem", image: "circlet.jpg" },

  // Barbarian Helm
  { type: "Barbarian Helm", normal: "Jawbone Cap", exceptional: "Jawbone Visor", elite: "Carnage Helm", image: "jawbone_cap.jpg" },
  { type: "Barbarian Helm", normal: "Fanged Helm", exceptional: "Lion Helm", elite: "Fury Visor", image: "fanged_helm.jpg" },
  { type: "Barbarian Helm", normal: "Horned Helm", exceptional: "Rage Mask", elite: "Destroyer Helm", image: "horned_helm.jpg" },
  { type: "Barbarian Helm", normal: "Assault Helmet", exceptional: "Savage Helmet", elite: "Conqueror Crown", image: "assault_helmet.jpg" },
  { type: "Barbarian Helm", normal: "Avenger Guard", exceptional: "Slayer Guard", elite: "Guardian Crown", image: "avenger_guard.jpg" },

  // Druid Helm
  { type: "Druid Helm", normal: "Wolf Head", exceptional: "Alpha Helm", elite: "Blood Spirit", image: "wolf_head.jpg" },
  { type: "Druid Helm", normal: "Hawk Helm", exceptional: "Griffon Headdress", elite: "Sun Spirit", image: "hawk_helm.jpg" },
  { type: "Druid Helm", normal: "Antlers", exceptional: "Hunter's Guise", elite: "Earth Spirit", image: "antlers.jpg" },
  { type: "Druid Helm", normal: "Falcon Mask", exceptional: "Sacred Feathers", elite: "Sky Spirit", image: "falcon_mask.jpg" },
  { type: "Druid Helm", normal: "Spirit Mask", exceptional: "Totemic Mask", elite: "Dream Spirit", image: "spirit_mask.jpg" },

  // Armor
  { type: "Armor", normal: "Quilted Armor", exceptional: "Ghost Armor", elite: "Dusk Shroud", image: "quilted_armor.jpg", shieldArmorWeight: "Light" },
  { type: "Armor", normal: "Leather Armor", exceptional: "Serpentskin Armor", elite: "Wyrmhide", image: "leather_armor.jpg", shieldArmorWeight: "Light" },
  { type: "Armor", normal: "Hard Leather Armor", exceptional: "Demonhide Armor", elite: "Scarab Husk", image: "hard_leather_armor.jpg", shieldArmorWeight: "Light" },
  { type: "Armor", normal: "Studded Leather", exceptional: "Trellised Armor", elite: "Wire Fleece", image: "studded_leather.jpg", shieldArmorWeight: "Light" },
  { type: "Armor", normal: "Ring Mail", exceptional: "Linked Mail", elite: "Diamond Mail", image: "ring_mail.jpg", shieldArmorWeight: "Medium" },
  { type: "Armor", normal: "Scale Mail", exceptional: "Tigulated Mail", elite: "Loricated Mail", image: "scale_mail.jpg", shieldArmorWeight: "Heavy" },
  { type: "Armor", normal: "Breast Plate", exceptional: "Cuirass", elite: "Great Hauberk", image: "breast_plate.jpg", shieldArmorWeight: "Light" },
  { type: "Armor", normal: "Chain Mail", exceptional: "Mesh Armor", elite: "Boneweave", image: "chain_mail.jpg", shieldArmorWeight: "Medium" },
  { type: "Armor", normal: "Splint Mail", exceptional: "Russet Armor", elite: "Balrog Skin", image: "splint_mail.jpg", shieldArmorWeight: "Medium" },
  { type: "Armor", normal: "Light Plate", exceptional: "Mage Plate", elite: "Archon Plate", image: "light_plate.jpg", shieldArmorWeight: "Light" },
  { type: "Armor", normal: "Field Plate", exceptional: "Sharktooth Armor", elite: "Kraken Shell", image: "field_plate.jpg", shieldArmorWeight: "Medium" },
  { type: "Armor", normal: "Plate Mail", exceptional: "Templar Coat", elite: "Hellforge Plate", image: "plate_mail.jpg", shieldArmorWeight: "Heavy" },
  { type: "Armor", normal: "Gothic Plate", exceptional: "Embossed Plate", elite: "Lacquered Plate", image: "gothic_plate.jpg", shieldArmorWeight: "Medium" },
  { type: "Armor", normal: "Full Plate Mail", exceptional: "Chaos Armor", elite: "Shadow Plate", image: "full_plate_mail.jpg", shieldArmorWeight: "Heavy" },
  { type: "Armor", normal: "Ancient Armor", exceptional: "Ornate Plate", elite: "Sacred Armor", image: "ancient_armor.jpg", shieldArmorWeight: "Medium" },

  // Shield
  { type: "Shield", normal: "Buckler", exceptional: "Defender", elite: "Heater", image: "buckler.jpg", shieldArmorWeight: "Light" },
  { type: "Shield", normal: "Small Shield", exceptional: "Round Shield", elite: "Luna", image: "small_shield.jpg", shieldArmorWeight: "Light" },
  { type: "Shield", normal: "Large Shield", exceptional: "Scutum", elite: "Hyperion", image: "large_shield.jpg", shieldArmorWeight: "Medium" },
  { type: "Shield", normal: "Kite Shield", exceptional: "Dragon Shield", elite: "Monarch", image: "kite_shield.jpg", shieldArmorWeight: "Light" },
  { type: "Shield", normal: "Spiked Shield", exceptional: "Barbed Shield", elite: "Blade Barrier", image: "spiked_shield.jpg", shieldArmorWeight: "Light" },
  { type: "Shield", normal: "Tower Shield", exceptional: "Pavise", elite: "Aegis", image: "tower_shield.jpg", shieldArmorWeight: "Heavy" },
  { type: "Shield", normal: "Bone Shield", exceptional: "Grim Shield", elite: "Troll Nest", image: "bone_shield.jpg", shieldArmorWeight: "Light" },
  { type: "Shield", normal: "Gothic Shield", exceptional: "Ancient Shield", elite: "Ward", image: "gothic_shield.jpg", shieldArmorWeight: "Medium" },

  // Paladin Shield
  { type: "Paladin Shield", normal: "Targe", exceptional: "Akaran Targe", elite: "Sacred Targe", image: "targe.jpg", shieldArmorWeight: "Light" },
  { type: "Paladin Shield", normal: "Rondache", exceptional: "Akaran Rondache", elite: "Sacred Rondache", image: "rondache.jpg", shieldArmorWeight: "Light" },
  { type: "Paladin Shield", normal: "Heraldic Shield", exceptional: "Protector Shield", elite: "Kurast Shield", image: "heraldic_shield.jpg", shieldArmorWeight: "Light" },
  { type: "Paladin Shield", normal: "Aerin Shield", exceptional: "Gilded Shield", elite: "Zakarum Shield", image: "aerin_shield.jpg", shieldArmorWeight: "Light" },
  { type: "Paladin Shield", normal: "Crown Shield", exceptional: "Royal Shield", elite: "Vortex Shield", image: "crown_shield.jpg", shieldArmorWeight: "Light" },

  // Shrunken Head
  { type: "Shrunken Head", normal: "Preserved Head", exceptional: "Mummified Trophy", elite: "Minion Skull", image: "preserved_head.jpg", shieldArmorWeight: "Light" },
  { type: "Shrunken Head", normal: "Zombie Head", exceptional: "Fetish Trophy", elite: "Hellspawn Skull", image: "zombie_head.jpg", shieldArmorWeight: "Light" },
  { type: "Shrunken Head", normal: "Unraveller Head", exceptional: "Sexton Trophy", elite: "Overseer Skull", image: "unraveller_head.jpg", shieldArmorWeight: "Light" },
  { type: "Shrunken Head", normal: "Gargoyle Head", exceptional: "Cantor Trophy", elite: "Succubus Skull", image: "gargoyle_head.jpg", shieldArmorWeight: "Light" },
  { type: "Shrunken Head", normal: "Demon Head", exceptional: "Hierophant Trophy", elite: "Bloodlord Skull", image: "demon_head.jpg", shieldArmorWeight: "Light" },

  // Grimoire
  { type: "Grimoire", normal: "Old Book", exceptional: "Burnt Text", elite: "Forgotten Volume", image: "oldbook.jpg", shieldArmorWeight: "Light" },
  { type: "Grimoire", normal: "Tome", exceptional: "Dark Tome", elite: "Occult Tome", image: "tome_book.jpg", shieldArmorWeight: "Light" },
  { type: "Grimoire", normal: "Codex", exceptional: "Dark Codex", elite: "Occult Codex", image: "codex.jpg", shieldArmorWeight: "Light" },
  { type: "Grimoire", normal: "Compendium", exceptional: "Possessed Compendium", elite: "Blasphemous Compendium", image: "compendium.jpg", shieldArmorWeight: "Light" },
  { type: "Grimoire", normal: "Grimoire", exceptional: "Possessed Grimoire", elite: "Blasphemous Grimoire", image: "grimoire.jpg", shieldArmorWeight: "Light" },

  // Belt
  { type: "Belt", normal: "Sash", exceptional: "Demonhide Sash", elite: "Spiderweb Sash", image: "sash_l.jpg" },
  { type: "Belt", normal: "Light Belt", exceptional: "Sharkskin Belt", elite: "Vampirefang Belt", image: "light_belt.jpg" },
  { type: "Belt", normal: "Belt", exceptional: "Mesh Belt", elite: "Mithril Coil", image: "belt_m.jpg" },
  { type: "Belt", normal: "Heavy Belt", exceptional: "Battle Belt", elite: "Troll Belt", image: "heavy_belt.jpg" },
  { type: "Belt", normal: "Plated Belt", exceptional: "War Belt", elite: "Colossus Girdle", image: "girdle_h.jpg" },

  // Boots
  { type: "Boots", normal: "Boots", exceptional: "Demonhide Boots", elite: "Wyrmhide Boots", image: "leather_boots.jpg" },
  { type: "Boots", normal: "Heavy Boots", exceptional: "Sharkskin Boots", elite: "Scarabshell Boots", image: "heavy_boots.jpg" },
  { type: "Boots", normal: "Chain Boots", exceptional: "Mesh Boots", elite: "Boneweave Boots", image: "chain_boots.jpg" },
  { type: "Boots", normal: "Light Plated Boots", exceptional: "Battle Boots", elite: "Mirrored Boots", image: "light_plate_boots.jpg" },
  { type: "Boots", normal: "Greaves", exceptional: "War Boots", elite: "Myrmidon Greaves", image: "plate_boots.jpg" },

  // Gloves
  { type: "Gloves", normal: "Leather Gloves", exceptional: "Demonhide Gloves", elite: "Bramble Mitts", image: "gloves_l.jpg" },
  { type: "Gloves", normal: "Heavy Gloves", exceptional: "Sharkskin Gloves", elite: "Vampirebone Gloves", image: "heavy_gloves.jpg" },
  { type: "Gloves", normal: "Chain Gloves", exceptional: "Heavy Bracers", elite: "Vambraces", image: "bracers_m.jpg" },
  { type: "Gloves", normal: "Light Gauntlets", exceptional: "Battle Gauntlets", elite: "Crusader Gauntlets", image: "light_gauntlets.jpg" },
  { type: "Gloves", normal: "Gauntlets", exceptional: "War Gauntlets", elite: "Ogre Gauntlets", image: "gaunlets_h.jpg" },

  // One-Handed Sword
  { type: "One-Handed Sword", normal: "Short Sword", exceptional: "Gladius", elite: "Falcata", image: "short_sword.jpg" },
  { type: "One-Handed Sword", normal: "Scimitar", exceptional: "Cutlass", elite: "Ataghan", image: "scimitar.jpg" },
  { type: "One-Handed Sword", normal: "Sabre", exceptional: "Shamshir", elite: "Elegant Blade", image: "saber.jpg" },
  { type: "One-Handed Sword", normal: "Falchion", exceptional: "Tulwar", elite: "Hydra Edge", image: "falchion.jpg" },
  { type: "One-Handed Sword", normal: "Crystal Sword", exceptional: "Dimensional Blade", elite: "Phase Blade", image: "crystal_sword.jpg" },
  { type: "One-Handed Sword", normal: "Broad Sword", exceptional: "Battle Sword", elite: "Conquest Sword", image: "broad_sword.jpg" },
  { type: "One-Handed Sword", normal: "Long Sword", exceptional: "Rune Sword", elite: "Cryptic Sword", image: "long_sword.jpg" },
  { type: "One-Handed Sword", normal: "War Sword", exceptional: "Ancient Sword", elite: "Mythical Sword", image: "war_sword.jpg" },

  // Two-Handed Sword
  { type: "Two-Handed Sword", normal: "Two-Handed Sword", exceptional: "Espandon", elite: "Legend Sword", image: "two_handed_sword.jpg" },
  { type: "Two-Handed Sword", normal: "Claymore", exceptional: "Dacian Falx", elite: "Highland Blade", image: "claymore.jpg" },
  { type: "Two-Handed Sword", normal: "Giant Sword", exceptional: "Tusk Sword", elite: "Balrog Blade", image: "giant_sword.jpg" },
  { type: "Two-Handed Sword", normal: "Bastard Sword", exceptional: "Gothic Sword", elite: "Champion Sword", image: "bastard_sword.jpg" },
  { type: "Two-Handed Sword", normal: "Flamberge", exceptional: "Zweihander", elite: "Colossus Sword", image: "flamberge.jpg" },
  { type: "Two-Handed Sword", normal: "Great Sword", exceptional: "Executioner Sword", elite: "Colossus Blade", image: "great_sword.jpg" },

  // Dagger
  { type: "Dagger", normal: "Dagger", exceptional: "Poignard", elite: "Bone Knife", image: "dagger.jpg" },
  { type: "Dagger", normal: "Dirk", exceptional: "Rondel", elite: "Mithril Point", image: "dirk.jpg" },
  { type: "Dagger", normal: "Kris", exceptional: "Cinquedeas", elite: "Fanged Knife", image: "kriss.jpg" },
  { type: "Dagger", normal: "Blade", exceptional: "Stiletto", elite: "Legend Spike", image: "blade.jpg" },

  // Axe
  { type: "Axe", normal: "Hand Axe", exceptional: "Hatchet", elite: "Tomahawk", image: "hand_axe.jpg" },
  { type: "Axe", normal: "Axe", exceptional: "Cleaver", elite: "Small Crescent", image: "axe.jpg" },
  { type: "Axe", normal: "Double Axe", exceptional: "Twin Axe", elite: "Ettin Axe", image: "double_axe.jpg" },
  { type: "Axe", normal: "Military Pick", exceptional: "Crowbill", elite: "War Spike", image: "military_pick.jpg" },
  { type: "Axe", normal: "War Axe", exceptional: "Naga", elite: "Berserker Axe", image: "war_axe.jpg" },
  { type: "Axe", normal: "Large Axe", exceptional: "Military Axe", elite: "Feral Axe", image: "large_axe.jpg" },
  { type: "Axe", normal: "Broad Axe", exceptional: "Bearded Axe", elite: "Silver-edged Axe", image: "broad_axe.jpg" },
  { type: "Axe", normal: "Battle Axe", exceptional: "Tabar", elite: "Decapitator", image: "battle_axe.jpg" },
  { type: "Axe", normal: "Great Axe", exceptional: "Gothic Axe", elite: "Champion Axe", image: "great_axe.jpg" },
  { type: "Axe", normal: "Giant Axe", exceptional: "Ancient Axe", elite: "Glorious Axe", image: "giant_axe.jpg" },

  // Polearm
  { type: "Polearm", normal: "Bardiche", exceptional: "Lochaber Axe", elite: "Ogre Axe", image: "bardiche.jpg" },
  { type: "Polearm", normal: "Voulge", exceptional: "Bill", elite: "Colossus Voulge", image: "voulge.jpg" },
  { type: "Polearm", normal: "Scythe", exceptional: "Battle Scythe", elite: "Thresher", image: "scythe.jpg" },
  { type: "Polearm", normal: "Poleaxe", exceptional: "Partizan", elite: "Cryptic Axe", image: "poleaxe.jpg" },
  { type: "Polearm", normal: "Halberd", exceptional: "Bec-de-Corbin", elite: "Great Poleaxe", image: "halberd.jpg" },
  { type: "Polearm", normal: "War Scythe", exceptional: "Grim Scythe", elite: "Giant Thresher", image: "war_scythe.jpg" },

  // Spear
  { type: "Spear", normal: "Spear", exceptional: "War Spear", elite: "Hyperion Spear", image: "spear.jpg" },
  { type: "Spear", normal: "Trident", exceptional: "Fuscina", elite: "Stygian Pike", image: "trident.jpg" },
  { type: "Spear", normal: "Brandistock", exceptional: "War Fork", elite: "Mancatcher", image: "brandistock.jpg" },
  { type: "Spear", normal: "Spetum", exceptional: "Yari", elite: "Ghost Spear", image: "spetum.jpg" },
  { type: "Spear", normal: "Pike", exceptional: "Lance", elite: "War Pike", image: "pike.jpg" },

  // Amazon Spear
  { type: "Amazon Spear", normal: "Maiden Spear", exceptional: "Ceremonial Spear", elite: "Matriarchal Spear", image: "maiden_spear.jpg" },
  { type: "Amazon Spear", normal: "Maiden Pike", exceptional: "Ceremonial Pike", elite: "Matriarchal Pike", image: "maiden_pike.jpg" },

  // Club
  { type: "Club", normal: "Club", exceptional: "Cudgel", elite: "Truncheon", image: "club.jpg" },
  { type: "Club", normal: "Spiked Club", exceptional: "Barbed Club", elite: "Tyrant Club", image: "spiked_club.jpg" },

  // Mace
  { type: "Mace", normal: "Mace", exceptional: "Flanged Mace", elite: "Reinforced Mace", image: "mace.jpg" },
  { type: "Mace", normal: "Morning Star", exceptional: "Jagged Star", elite: "Devil Star", image: "morning_star.jpg" },
  { type: "Mace", normal: "Flail", exceptional: "Knout", elite: "Scourge", image: "flail.jpg" },

  // Hammer
  { type: "Hammer", normal: "War Hammer", exceptional: "Battle Hammer", elite: "Legendary Mallet", image: "war_hammer.jpg" },
  { type: "Hammer", normal: "Maul", exceptional: "War Club", elite: "Ogre Maul", image: "maul.jpg" },
  { type: "Hammer", normal: "Great Maul", exceptional: "Martel de Fer", elite: "Thunder Maul", image: "great_maul.jpg" },

  // Scepter
  { type: "Scepter", normal: "Scepter", exceptional: "Rune Scepter", elite: "Mighty Scepter", image: "scepter.jpg" },
  { type: "Scepter", normal: "Grand Scepter", exceptional: "Holy Water Sprinkler", elite: "Seraph Rod", image: "grand_scepter.jpg" },
  { type: "Scepter", normal: "War Scepter", exceptional: "Divine Scepter", elite: "Caduceus", image: "war_scepter.jpg" },

  // Staff
  { type: "Staff", normal: "Short Staff", exceptional: "Jo Staff", elite: "Walking Stick", image: "short_staff.jpg" },
  { type: "Staff", normal: "Long Staff", exceptional: "Quarterstaff", elite: "Stalagmite", image: "long_staff.jpg" },
  { type: "Staff", normal: "Gnarled Staff", exceptional: "Cedar Staff", elite: "Elder Staff", image: "gnarled_staff.jpg" },
  { type: "Staff", normal: "Battle Staff", exceptional: "Gothic Staff", elite: "Shillelagh", image: "battle_staff.jpg" },
  { type: "Staff", normal: "War Staff", exceptional: "Rune Staff", elite: "Archon Staff", image: "war_staff.jpg" },

  // Sorceress Orb
  { type: "Sorceress Orb", normal: "Eagle Orb", exceptional: "Glowing Orb", elite: "Heavenly Stone", image: "eagle_orb.jpg" },
  { type: "Sorceress Orb", normal: "Sacred Globe", exceptional: "Crystalline Globe", elite: "Eldritch Orb", image: "sacred_globe.jpg" },
  { type: "Sorceress Orb", normal: "Smoked Sphere", exceptional: "Cloudy Sphere", elite: "Demon Heart", image: "smoked_sphere.jpg" },
  { type: "Sorceress Orb", normal: "Clasped Orb", exceptional: "Sparkling Ball", elite: "Vortex Orb", image: "clasped_orb.jpg" },
  { type: "Sorceress Orb", normal: "Jared's Stone", exceptional: "Swirling Crystal", elite: "Dimensional Shard", image: "dragon_stone.jpg" },

  // Wand
  { type: "Wand", normal: "Wand", exceptional: "Burnt Wand", elite: "Polished Wand", image: "wand.jpg" },
  { type: "Wand", normal: "Yew Wand", exceptional: "Petrified Wand", elite: "Ghost Wand", image: "yew_wand.jpg" },
  { type: "Wand", normal: "Bone Wand", exceptional: "Tomb Wand", elite: "Lich Wand", image: "bone_wand.jpg" },
  { type: "Wand", normal: "Grim Wand", exceptional: "Grave Wand", elite: "Unearthed Wand", image: "grim_wand.jpg" },

  // Assassin Katar
  { type: "Assassin Katar", normal: "Katar", exceptional: "Quhab", elite: "Suwayyah", image: "katar.jpg" },
  { type: "Assassin Katar", normal: "Wrist Blade", exceptional: "Wrist Spike", elite: "Wrist Sword", image: "katar.jpg" },
  { type: "Assassin Katar", normal: "Hatchet Hands", exceptional: "Fascia", elite: "War Fist", image: "hatchet_hands.jpg" },
  { type: "Assassin Katar", normal: "Cestus", exceptional: "Hand Scythe", elite: "Battle Cestus", image: "hatchet_hands.jpg" },
  { type: "Assassin Katar", normal: "Claws", exceptional: "Greater Claws", elite: "Feral Claws", image: "claws.jpg" },
  { type: "Assassin Katar", normal: "Blade Talons", exceptional: "Greater Talons", elite: "Runic Talons", image: "claws.jpg" },
  { type: "Assassin Katar", normal: "Scissors Katar", exceptional: "Scissors Quhab", elite: "Scissors Suwayyah", image: "scissors_katar.jpg" },

  // Bow
  { type: "Bow", normal: "Short Bow", exceptional: "Edge Bow", elite: "Spider Bow", image: "short_bow.jpg" },
  { type: "Bow", normal: "Hunter's Bow", exceptional: "Razor Bow", elite: "Blade Bow", image: "hunters_bow.jpg" },
  { type: "Bow", normal: "Long Bow", exceptional: "Cedar Bow", elite: "Shadow Bow", image: "long_bow.jpg" },
  { type: "Bow", normal: "Composite Bow", exceptional: "Double Bow", elite: "Great Bow", image: "composite_bow.jpg" },
  { type: "Bow", normal: "Short Battle Bow", exceptional: "Short Siege Bow", elite: "Diamond Bow", image: "short_battle_bow.jpg" },
  { type: "Bow", normal: "Long Battle Bow", exceptional: "Large Siege Bow", elite: "Crusader Bow", image: "long_battle_bow.jpg" },
  { type: "Bow", normal: "Short War Bow", exceptional: "Rune Bow", elite: "Ward Bow", image: "short_war_bow.jpg" },
  { type: "Bow", normal: "Long War Bow", exceptional: "Gothic Bow", elite: "Hydra Bow", image: "long_war_bow.jpg" },

  // Amazon Bow
  { type: "Amazon Bow", normal: "Stag Bow", exceptional: "Ashwood Bow", elite: "Matriarchal Bow", image: "stag_bow.jpg" },
  { type: "Amazon Bow", normal: "Reflex Bow", exceptional: "Ceremonial Bow", elite: "Grand Matron Bow", image: "reflex_bow.jpg" },

  // Crossbow
  { type: "Crossbow", normal: "Light Crossbow", exceptional: "Arbalest", elite: "Pellet Bow", image: "light_crossbow.jpg" },
  { type: "Crossbow", normal: "Crossbow", exceptional: "Siege Crossbow", elite: "Gorgon Crossbow", image: "crossbow.jpg" },
  { type: "Crossbow", normal: "Heavy Crossbow", exceptional: "Ballista", elite: "Colossus Crossbow", image: "heavy_crossbow.jpg" },
  { type: "Crossbow", normal: "Repeating Crossbow", exceptional: "Chu-Ko-Nu", elite: "Demon Crossbow", image: "repeating_crossbow.jpg" },

  // Javelin
  { type: "Javelin", normal: "Javelin", exceptional: "War Javelin", elite: "Hyperion Javelin", image: "javelin.jpg" },
  { type: "Javelin", normal: "Pilum", exceptional: "Great Pilum", elite: "Stygian Pilum", image: "pilum.jpg" },
  { type: "Javelin", normal: "Short Spear", exceptional: "Simbilan", elite: "Balrog Spear", image: "short_spear.jpg" },
  { type: "Javelin", normal: "Glaive", exceptional: "Spiculum", elite: "Ghost Glaive", image: "glaive.jpg" },
  { type: "Javelin", normal: "Throwing Spear", exceptional: "Harpoon", elite: "Winged Harpoon", image: "throwing_spear.jpg" },

  // Amazon Javelin
  { type: "Amazon Javelin", normal: "Maiden Javelin", exceptional: "Ceremonial Javelin", elite: "Matriarchal Javelin", image: "maiden_javelin.jpg" },

  // Throwing
  { type: "Throwing", normal: "Throwing Knife", exceptional: "Battle Dart", elite: "Flying Knife", image: "throwing_knife.jpg" },
  { type: "Throwing", normal: "Balanced Knife", exceptional: "War Dart", elite: "Winged Knife", image: "balanced_knife.jpg" },
  { type: "Throwing", normal: "Throwing Axe", exceptional: "Francisca", elite: "Flying Axe", image: "throwing_axe.jpg" },
  { type: "Throwing", normal: "Balanced Axe", exceptional: "Hurlbat", elite: "Winged Axe", image: "balanced_axe.jpg" },
];