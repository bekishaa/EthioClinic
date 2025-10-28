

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
        title: "Hematology",
        tests: [
            { name: "B/F", description: "Blood Film", price: 100 },
            { name: "WBCs total", description: "White Blood Cell Total Count", price: 80 },
            { name: "Diff. Count", description: "Differential Count", price: 100 },
            { name: "Hgb", description: "Hemoglobin", price: 70 },
            { name: "Hct", description: "Hematocrit", price: 70 },
            { name: "ESR", description: "Erythrocyte Sedimentation Rate", price: 80 },
            { name: "B/G & RB", description: "Blood Group & Rh", price: 100 },
            { name: "CBC", description: "Complete Blood Count", price: 150 },
            { name: "Platelet Count", description: "Bleeding or clotting disorders", price: 90 },
            { name: "Reticulocyte Count", description: "Bone marrow activity", price: 110 },
        ],
    },
    {
        title: "Urinalysis",
        tests: [
            { name: "Glucose", description: "Urine Glucose", price: 50 },
            { name: "Protein", description: "Urine Protein", price: 50 },
            { name: "Urobilinogen", description: "Urine Urobilinogen", price: 50 },
            { name: "Bilirubin", description: "Urine Bilirubin", price: 50 },
            { name: "Ketone", description: "Urine Ketone", price: 50 },
            { name: "PH", description: "Urine pH", price: 40 },
            { name: "SP.Gravity", description: "Specific Gravity", price: 40 },
            { name: "Nitrate", description: "Urine Nitrate", price: 50 },
            { name: "Color", description: "Urine Color", price: 30 },
            { name: "V-DU", description: "VDRL on Urine", price: 120 },
            { name: "Urine Routine", description: "Full urinalysis", price: 80 },
        ],
    },
    {
        title: "Serology",
        tests: [
            { name: "Widal test", description: "Typhoid fever", price: 130 },
            { name: "Weil-Felix test", description: "Rickettsial infection", price: 140 },
            { name: "Rheumatoid", description: "Rheumatoid Factor", price: 150 },
            { name: "ASO", description: "ASO Titre", price: 140 },
            { name: "VDRL/RPR", description: "Syphilis", price: 120 },
            { name: "Preg test", description: "Pregnancy Test", price: 100 },
            { name: "H Pylori", description: "H. pylori Antibody", price: 180 },
            { name: "HBsAg", description: "Hepatitis B", price: 150 },
            { name: "PIHCT", description: "PIHCT", price: 250 },
            { name: "HCV", description: "Hepatitis C", price: 160 },
            { name: "HIV", description: "HIV I & II", price: 250 },
            { name: "UIS", description: "Urine Inspection", price: 80 },
            { name: "EKG", description: "Electrocardiogram", price: 300 },
            { name: "X-ray", description: "X-ray imaging", price: 400 },
            { name: "X-HBV", description: "Hepatitis B related X-ray", price: 450 },
        ],
    },
    {
        title: "Microscopy",
        tests: [
            { name: "WBCs", description: "White Blood Cells", price: 60 },
            { name: "RBCs", description: "Red Blood Cells", price: 60 },
            { name: "Bacteria", description: "Bacteria presence", price: 70 },
            { name: "Others", description: "Other microscopic elements", price: 50 },
        ],
    },
     {
        title: "Bacterology",
        tests: [
            { name: "AFB", description: "Acid-Fast Bacillus", price: 200 },
            { name: "Gram Stain", description: "Gram Stain", price: 120 },
        ],
    },
    {
        title: "Mycology",
        tests: [
            { name: "Wet Smear/Mount", description: "Wet Smear or Mount", price: 150 },
            { name: "KOH", description: "Potassium Hydroxide Test", price: 100 },
        ],
    },
    {
        title: "Parastology",
        tests: [
            { name: "Appearance", description: "Stool Appearance", price: 40 },
            { name: "Microscopy", description: "Stool Microscopy", price: 100 },
            { name: "Occult Blood", description: "Stool Occult Blood", price: 90 },
        ],
    },
    {
        title: "Semen and Body Fluid analysis",
        tests: [
            { name: "Appearance", description: "Fluid Appearance", price: 60 },
            { name: "WBC", description: "Fluid WBC", price: 70 },
            { name: "D Color", description: "Fluid Color", price: 50 },
            { name: "P.H", description: "Fluid pH", price: 50 },
            { name: "Protein", description: "Fluid Protein", price: 80 },
            { name: "Gram Stain", description: "Fluid Gram Stain", price: 120 },
        ],
    },
    {
        title: "Clinical Chemistry",
        tests: [
            { name: "RBS", description: "Random Blood Sugar", price: 60 },
            { name: "FBS", description: "Fasting Blood Sugar", price: 60 },
            { name: "Cholesterol", description: "Total Cholesterol", price: 100 },
            { name: "BUN", description: "Blood Urea Nitrogen", price: 90 },
            { name: "Uric Acid", description: "Serum Uric Acid", price: 90 },
            { name: "SGPT", description: "SGPT/ALT", price: 100 },
            { name: "SGOT", description: "SGOT/AST", price: 100 },
            { name: "Creatinine", description: "Serum Creatinine", price: 90 },
            { name: "A/K Phos", description: "Alkaline Phosphatase", price: 110 },
            { name: "Billrobin D", description: "Bilirubin Direct", price: 80 },
            { name: "Billrobin T", description: "Bilirubin Total", price: 80 },
        ],
    },
];

export const allLabTests = labTestCategories.flatMap(category => category.tests);
