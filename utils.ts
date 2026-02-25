import { ATARecord, PathwayStage } from './types';
import { RAW_TSV_DATA } from './data';

export const parseATAData = (): ATARecord[] => {
  const lines = RAW_TSV_DATA.split('\n');
  const records: ATARecord[] = [];

  // Skip header row (index 0)
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const parts = line.split('\t');
    // Ensure we handle the full 14 columns
    if (parts.length < 7) continue;

    const [
      ata, 
      description, 
      domain, 
      aor, 
      stksStr, 
      contextStr, 
      rawNote,
      motivation,
      interfacedAtasStr,
      rbac,
      knotsStr,
      knotSlugsStr,
      knotDirPathsStr,
      knotSkeleton
    ] = parts;
    
    const stks = stksStr?.split(',').map(s => s.trim()).filter(Boolean) || [];
    const context = contextStr?.split(',').map(s => s.trim()).filter(Boolean) || [];
    const interfacedAtas = interfacedAtasStr?.split(',').map(s => s.trim()).filter(Boolean) || [];
    const knots = knotsStr?.split(',').map(s => s.trim()).filter(Boolean) || [];
    const knotSlugs = knotSlugsStr?.split(';').map(s => s.trim()).filter(Boolean) || [];
    const knotDirPaths = knotDirPathsStr?.split(';').map(s => s.trim()).filter(Boolean) || [];

    records.push({
      ata,
      description,
      domain,
      aor,
      stks,
      context,
      note: rawNote,
      motivation: motivation || 'N/A',
      interfacedAtas,
      rbac: rbac || 'N/A',
      knots,
      knotSlugs,
      knotDirPaths,
      knotSkeleton: knotSkeleton || 'N/A',
      scope: rawNote.split('. K')[0],
      stakeholders: stks,
      pathways: [] // Calculated later if needed
    });
  }

  return records;
};

// --- Intelligent Pathway Generation Engine ---

const getStage1 = (ata: ATARecord): PathwayStage => {
    let activity = `Define ${ata.description.toLowerCase()} high-level requirements.`;
    const deliverables = ['System Requirements Doc (SRD)', 'Concept of Operations'];
    
    if (ata.domain.includes('PROGRAM')) {
        activity = `Establish governance and program baseline for ${ata.description.toLowerCase()}.`;
        deliverables.push('Program Management Plan');
    } else if (ata.domain.includes('OPS')) {
        activity = `Define operational policies and mission scenarios for ${ata.description.toLowerCase()}.`;
    } else if (ata.knots.includes('K01')) {
        activity += ' Align with Certification Basis.';
        deliverables.push('Cert Plan');
    }

    return { name: 'Requirements/ConOps', activities: activity, deliverables };
};

const getStage2 = (ata: ATARecord): PathwayStage => {
    let activity = 'Develop system architecture and internal interfaces.';
    const deliverables = ['Architecture Description', 'Interface Control Docs (ICDs)'];

    if (ata.domain.includes('INFRASTRUCTURES')) {
        activity = 'Master plan ground infrastructure and utility interfaces.';
        deliverables.push('Civil Works Plan');
    } else if (ata.domain.includes('NEURAL')) {
        activity = 'Design data schemas, ontologies, and connectivity graphs.';
        deliverables.push('Data Schema Spec');
    }
    
    if (ata.knots.includes('K04')) {
        activity += ' Focus on resolving cross-domain physical/logical boundaries.';
    }

    return { name: 'Architecture/ICDs', activities: activity, deliverables };
};

const getStage3 = (ata: ATARecord): PathwayStage => {
    let activity = 'Detailed design and fabrication/coding.';
    const deliverables = ['Detailed Design Drawings', 'Prototype/Code'];

    if (ata.domain.includes('SIM_TEST')) {
        activity = 'Develop simulation models, test scripts, and integration benches.';
        deliverables[1] = 'Sim Models & Scripts';
    } else if (ata.domain.includes('PROGRAM')) {
        activity = 'Implement management processes and dashboard tools.';
        deliverables[0] = 'Process Definition';
    }

    if (ata.knots.includes('K10')) {
        activity += ' Validate supply chain readiness and manufacturing processes.';
    }

    return { name: 'Build/Implement', activities: activity, deliverables };
};

const getStage4 = (ata: ATARecord): PathwayStage => {
    let activity = 'Execute verification and qualification campaigns.';
    const deliverables = ['Test Procedures', 'Test Reports'];

    if (ata.domain.includes('NEURAL')) {
        activity = 'Validate data integrity, schema compliance, and model performance.';
        deliverables.push('Data Quality Report');
    }
    
    if (ata.knots.includes('K05')) {
        activity = 'Perform model validation to support credit against physical tests.';
        deliverables.push('Model Validation Evidence');
    }

    return { name: 'Verify/Qualify', activities: activity, deliverables };
};

const getStage5 = (ata: ATARecord): PathwayStage => {
    let activity = 'Freeze configuration and issue official release.';
    const deliverables = ['Release Note', 'Baseline Configuration'];

    if (ata.domain.includes('OPS')) {
        activity = 'Approve final procedures and training manuals.';
        deliverables[1] = 'Approved Procedures';
    }

    if (ata.knots.includes('K01')) {
        deliverables.push('Declaration of Compliance');
    }

    return { name: 'Baseline/Release', activities: activity, deliverables };
};

const getStage6 = (ata: ATARecord): PathwayStage => {
    let activity = 'Monitor operational performance and maintenance.';
    const deliverables = ['Performance Logs', 'In-Service Reports'];

    if (ata.domain.includes('INFRASTRUCTURES')) {
        activity = 'Manage facility operations and asset maintenance.';
    } else if (ata.domain.includes('NEURAL')) {
        activity = 'Monitor model drift, bias, and data quality metrics.';
        deliverables.push('Drift Report');
    }

    if (ata.knots.includes('K14')) {
        activity += ' track reliability growth and adjust intervals.';
    }

    return { name: 'Operate/Monitor', activities: activity, deliverables };
};

export const generateSmartPathway = (ata: ATARecord): PathwayStage[] => {
    return [
        getStage1(ata),
        getStage2(ata),
        getStage3(ata),
        getStage4(ata),
        getStage5(ata),
        getStage6(ata),
    ];
};