/* ============================================================
   SOFTWARE — public repositories shown on /software/.
   Only list code that is already public on GitHub.
   Fields: name, repo (owner/name), what (one line), lang, licence (optional),
           doi (optional Zenodo DOI), group (methods | genomics | migration),
           thread (optional /research/#... anchor), threadLabel, tags (optional list)
   ============================================================ */
window.SITE = window.SITE || {};
window.SITE.softwareGroups = [
  ["methods", "Spatial and imaging methods"],
  ["genomics", "Genomics and gene regulation"],
  ["migration", "Cell migration"]
];
window.SITE.software = [
  {name:"WEFT", repo:"subhajit-dutta-bio/weft-spatial", paper:"https://doi.org/10.21203/rs.3.rs-12084936/v1", group:"methods", lang:"Python", licence:"MIT", thread:"/research/#imaging", threadLabel:"Ch3 · Quantitative imaging", tags:["Spatial transcriptomics", "Orientation fields", "Tissue architecture"], what:"Orientation fields of spatial gene expression and how they align with the tissue's own fabric."},
  {name:"DYNLL1 nuclear alignment", repo:"subhajit-dutta-bio/dynll1-u2os-nuclear-alignment", group:"methods", lang:"Python", licence:"MIT", thread:"/research/#telomere", threadLabel:"Ch1 · Telomeres & imaging", tags:["High-content imaging", "Nuclear alignment", "Telomeric 12q"], what:"Reproducible analysis of local nuclear alignment after DYNLL1 targeting in U2OS cells, with the accompanying telomeric 12q pattern."},
  {name:"MitoTemporal", repo:"subhajit-dutta-bio/MitoTemporal", group:"genomics", lang:"Python", licence:"MIT", thread:"/research/#mitochondria", threadLabel:"Ch2 · Mitochondria", tags:["Breast cancer cohorts", "Mitochondrial import", "Transcriptomics"], what:"Analysis code showing that mitochondrial import transcription tracks oestrogen-receptor activity in breast cancer. Code only; no datasets."},
  {name:"EnhancerForge v1.0", repo:"subhajit-dutta-bio/EnhancerForge-v1.0", paper:"https://doi.org/10.64898/2026.12.08.772309", group:"genomics", lang:"Release archive", licence:"MIT", thread:"/research/#pancancer", threadLabel:"Ch4 · Gene regulation", tags:["Enhancer design", "Regulatory grammar", "Sequence optimisation"], what:"Cell-type-specific enhancer design by grammar-constrained sequence optimisation."},
  {name:"Cell Migration Analysis Pipeline", repo:"subhajit-dutta-bio/Cell-Migration-Analysis-Pipeline", group:"migration", lang:"Python · Jupyter / Colab", licence:"MIT", thread:"/research/#imaging", threadLabel:"Ch3 · Quantitative imaging", tags:["TrackMate", "MSD & directionality", "Rose plots & statistics"], what:"Turns TrackMate track tables into per-cell speed, displacement, directionality, MSD and turning angles, with rose plots, movies and automatic statistical comparison between conditions."},
  {name:"Cell Track Analyzer (CTA)", repo:"subhajit-dutta-bio/CTA", group:"migration", lang:"Python · Jupyter", thread:"/research/#imaging", threadLabel:"Ch3 · Quantitative imaging", tags:["TrackMate", "Single-cell tracks", "Migration metrics"], what:"Reads TrackMate cell-migration data and reports the main migration parameters per track."}
];
