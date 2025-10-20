
export type LabTestItem = {
    name: string;
    description: string;
    price: number;
};

export type LabTestCategory = {
    title: string;
    tests: LabTestItem[];
};

export const labTestCategories: LabTestCategory[] = [
    {
        title: "Hematology Tests",
        tests: [
            { name: "CBC (Complete Blood Count)", description: "Checks blood cells – anemia, infection", price: 150 },
            { name: "ESR", description: "Detects inflammation", price: 80 },
            { name: "Hemoglobin (Hb)", description: "Checks for anemia", price: 70 },
            { name: "Platelet Count", description: "Bleeding or clotting disorders", price: 90 },
            { name: "Peripheral Blood Film", description: "Examines blood cell shape", price: 120 },
            { name: "Reticulocyte Count", description: "Bone marrow activity", price: 110 },
            { name: "Blood Grouping & Cross Match", description: "Transfusion compatibility", price: 200 },
            { name: "Coagulation Profile (PT, aPTT, INR)", description: "Clotting ability", price: 250 },
        ],
    },
    {
        title: "Biochemistry Tests",
        tests: [
            { name: "FBS / RBS", description: "Diabetes", price: 60 },
            { name: "Urea, Creatinine, Electrolytes", description: "Kidney function", price: 180 },
            { name: "LFT (AST, ALT, ALP, Bilirubin, Protein)", description: "Liver function", price: 220 },
            { name: "Lipid Profile", description: "Heart disease risk", price: 250 },
            { name: "Calcium, Magnesium, Phosphate", description: "Mineral balance", price: 150 },
            { name: "Uric Acid", description: "Gout, kidney disease", price: 90 },
            { name: "Amylase, Lipase", description: "Pancreatic function", price: 160 },
        ],
    },
    {
        title: "Serology / Immunology Tests",
        tests: [
            { name: "Widal Test", description: "Typhoid fever", price: 130 },
            { name: "Weil-Felix Test", description: "Rickettsial infection", price: 140 },
            { name: "HBsAg", description: "Hepatitis B", price: 150 },
            { name: "Anti-HCV", description: "Hepatitis C", price: 160 },
            { name: "HIV I & II", description: "HIV infection", price: 250 },
            { name: "VDRL / RPR", description: "Syphilis", price: 120 },
            { name: "H. pylori Antibody", description: "Stomach ulcer infection", price: 180 },
            { name: "ASO Titre", description: "Post-streptococcal infection", price: 140 },
            { name: "CRP", description: "Inflammation", price: 100 },
            { name: "RF (Rheumatoid Factor)", description: "Arthritis", price: 150 },
            { name: "ANA", description: "Autoimmune disease", price: 300 },
            { name: "Brucella Test", description: "Brucellosis", price: 170 },
            { name: "Dengue NS1 / IgM / IgG", description: "Dengue fever", price: 350 },
            { name: "COVID-19 Test", description: "Coronavirus infection", price: 500 },
        ],
    },
    {
        title: "Microbiology / Parasitology",
        tests: [
            { name: "Urine Routine & Culture", description: "Urinary tract infection", price: 150 },
            { name: "Stool Routine & Culture", description: "Intestinal infection", price: 150 },
            { name: "Sputum for AFB", description: "Tuberculosis", price: 200 },
            { name: "Blood Culture", description: "Sepsis", price: 400 },
            { name: "Wound / Throat Swab Culture", description: "Bacterial infection", price: 180 },
            { name: "Stool for Ova & Parasite", description: "Parasitic infection", price: 120 },
            { name: "Malaria Parasite (MP Test)", description: "Malaria", price: 100 },
        ],
    },
    {
        title: "Endocrine / Hormonal Tests",
        tests: [
            { name: "TSH, T3, T4", description: "Thyroid function", price: 300 },
            { name: "Insulin", description: "Diabetes", price: 250 },
            { name: "Cortisol", description: "Stress hormone", price: 280 },
            { name: "LH, FSH, Estrogen, Progesterone", description: "Reproductive hormones", price: 450 },
            { name: "Testosterone", description: "Male hormone", price: 280 },
            { name: "Prolactin", description: "Pituitary gland function", price: 260 },
        ],
    },
    {
        title: "Urine & Stool Routine Tests",
        tests: [
            { name: "Urine Routine (Sugar, Protein, Pus Cells, RBC)", description: "Kidney or infection check", price: 80 },
            { name: "Stool Routine (Blood, Mucus, Parasite)", description: "Digestive system check", price: 80 },
        ],
    },
];
