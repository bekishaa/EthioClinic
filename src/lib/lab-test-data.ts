
export type LabTestItem = {
    name: string;
    description: string;
};

export type LabTestCategory = {
    title: string;
    tests: LabTestItem[];
};

export const labTestCategories: LabTestCategory[] = [
    {
        title: "Hematology Tests",
        tests: [
            { name: "CBC (Complete Blood Count)", description: "Checks blood cells – anemia, infection" },
            { name: "ESR", description: "Detects inflammation" },
            { name: "Hemoglobin (Hb)", description: "Checks for anemia" },
            { name: "Platelet Count", description: "Bleeding or clotting disorders" },
            { name: "Peripheral Blood Film", description: "Examines blood cell shape" },
            { name: "Reticulocyte Count", description: "Bone marrow activity" },
            { name: "Blood Grouping & Cross Match", description: "Transfusion compatibility" },
            { name: "Coagulation Profile (PT, aPTT, INR)", description: "Clotting ability" },
        ],
    },
    {
        title: "Biochemistry Tests",
        tests: [
            { name: "FBS / RBS", description: "Diabetes" },
            { name: "Urea, Creatinine, Electrolytes", description: "Kidney function" },
            { name: "LFT (AST, ALT, ALP, Bilirubin, Protein)", description: "Liver function" },
            { name: "Lipid Profile", description: "Heart disease risk" },
            { name: "Calcium, Magnesium, Phosphate", description: "Mineral balance" },
            { name: "Uric Acid", description: "Gout, kidney disease" },
            { name: "Amylase, Lipase", description: "Pancreatic function" },
        ],
    },
    {
        title: "Serology / Immunology Tests",
        tests: [
            { name: "Widal Test", description: "Typhoid fever" },
            { name: "Weil-Felix Test", description: "Rickettsial infection" },
            { name: "HBsAg", description: "Hepatitis B" },
            { name: "Anti-HCV", description: "Hepatitis C" },
            { name: "HIV I & II", description: "HIV infection" },
            { name: "VDRL / RPR", description: "Syphilis" },
            { name: "H. pylori Antibody", description: "Stomach ulcer infection" },
            { name: "ASO Titre", description: "Post-streptococcal infection" },
            { name: "CRP", description: "Inflammation" },
            { name: "RF (Rheumatoid Factor)", description: "Arthritis" },
            { name: "ANA", description: "Autoimmune disease" },
            { name: "Brucella Test", description: "Brucellosis" },
            { name: "Dengue NS1 / IgM / IgG", description: "Dengue fever" },
            { name: "COVID-19 Test", description: "Coronavirus infection" },
        ],
    },
    {
        title: "Microbiology / Parasitology",
        tests: [
            { name: "Urine Routine & Culture", description: "Urinary tract infection" },
            { name: "Stool Routine & Culture", description: "Intestinal infection" },
            { name: "Sputum for AFB", description: "Tuberculosis" },
            { name: "Blood Culture", description: "Sepsis" },
            { name: "Wound / Throat Swab Culture", description: "Bacterial infection" },
            { name: "Stool for Ova & Parasite", description: "Parasitic infection" },
            { name: "Malaria Parasite (MP Test)", description: "Malaria" },
        ],
    },
    {
        title: "Endocrine / Hormonal Tests",
        tests: [
            { name: "TSH, T3, T4", description: "Thyroid function" },
            { name: "Insulin", description: "Diabetes" },
            { name: "Cortisol", description: "Stress hormone" },
            { name: "LH, FSH, Estrogen, Progesterone", description: "Reproductive hormones" },
            { name: "Testosterone", description: "Male hormone" },
            { name: "Prolactin", description: "Pituitary gland function" },
        ],
    },
    {
        title: "Urine & Stool Routine Tests",
        tests: [
            { name: "Urine Routine (Sugar, Protein, Pus Cells, RBC)", description: "Kidney or infection check" },
            { name:gex "Stool Routine (Blood, Mucus, Parasite)", description: "Digestive system check" },
        ],
    },
];
