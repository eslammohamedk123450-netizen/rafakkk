// English titles and descriptions of the Family, Etiquette and Zakat sections (menu text only).
// The lessons inside these sections stay Arabic until their English text is written from read sources.
// Plain translation of the Arabic section texts in family-data.ts, adab-sections.ts and zakat-sections.ts.
export type SectionMeta = Record<string, { title: string; description: string }>;

export const FAMILY_SECTION_EN: SectionMeta = {
  spouses: { title: "Kind Treatment Between Spouses", description: "A reminder of affection, mercy, respect, cooperation and mutual rights in shared life, and the call to pray at home." },
  children: { title: "Raising Children", description: "Parenting meanings that help build faith, character and gentleness inside the home." },
  relatives: { title: "Special Family Relationships", description: "In-laws and the families of both spouses and the limits of interference among them, along with teenagers and quarrels between siblings. Connected to the sections on kind treatment between spouses and raising children." },
  parents: { title: "Kindness to Parents", description: "The status of parents, doing good to them, keeping family ties, and the warning against disobedience." },
  inheritance: { title: "Inheritance and the Rights of Heirs", description: "The right of daughters, women and young children in inheritance, the orphan's wealth, and the limits set by Allah in dividing an estate." },
  social: { title: "Neighbors, Colleagues and Society", description: "Privacy and blackmail, singing and music, the family's duty toward its children, rumors, reckless driving and the right of the road, protecting the environment, public money, volunteer work, and removing harm from the road." },
  "kids-money": { title: "My Allowance as a Child", description: "Giving charity from one's allowance, spending carefully and saving, earning from the work of one's hands, and repaying debts to their owners." },
  "work-ethics": { title: "Work and Professional Ethics", description: "Trustworthiness and not neglecting duties, the relationship between worker and employer, honesty in attendance, bribery and gifts, cheating, and seeking lawful provision." },
  elderly: { title: "The Elderly and Caring for Parents", description: "Kindness to parents in old age, caring for them and the limits of obedience, care homes for the elderly, and gentleness with them in illness." },
  "kids-adab": { title: "Prayer and Good Character for Children", description: "Easy lessons for young children: prayer, wudu and remembrance, truthfulness and kindness to parents, good manners with friends, cleanliness, kindness to animals, and gratitude." },
  "women-fiqh": { title: "Rulings Specific to Women", description: "The basics of the rulings on menstruation and making up fasts, the hijab, postnatal bleeding with its length and rulings, a woman's prayer at home and in the mosque, her going to it, her leading women in prayer, and her standing behind her husband. Khul' has a detailed lesson in the Divorce section, and choosing a husband and the girl's consent has a lesson in the Marriage section." },
};

export const ADAB_SECTION_EN: SectionMeta = {
  "adab-food": { title: "Food and Drink", description: "The etiquette of eating and drinking as the Prophet, peace be upon him, taught it." },
  "adab-social": { title: "Greeting, the Home and the Gathering", description: "Greeting, asking permission, entering the home, sneezing, sitting with people, and answering an invitation." },
  "adab-mosque": { title: "The Mosque", description: "What a person says on entering and leaving the mosque, and what suits him there." },
  "adab-travel": { title: "Travel", description: "The travel supplication, gentleness toward the traveller, and his return to his family." },
  "adab-sick": { title: "The Sick", description: "Visiting the sick, making supplication for them, and a word that reassures them." },
  "adab-sleep": { title: "Sleeping and Waking", description: "What a person does before going to sleep and on waking." },
  "adab-dress": { title: "Clothing", description: "What suits a Muslim in his clothes: modesty and beauty without arrogance." },
};

export const ZAKAT_SECTION_EN: SectionMeta = {
  "zakat-guide": { title: "Zakat Guide", description: "On whom zakat is due and its conditions, zakat on crops and fruit, who may receive zakat, the ruling on delaying or paying zakat in installments, the standard of gold purity used for the nisab, zakat on trade goods, zakat on a woman's gold jewelry, and zakat on shares and companies, with verses and hadiths. The nisab and zakat on trade, jewelry and shares are also in the Religious School." },
  "tazkiya-mal": { title: "Texts on Purifying Wealth", description: "Two long texts: purifying wealth in the Noble Qur'an, and spending and miserliness in the Prophetic Sunnah, with clear verses and authentic hadiths." },
};
