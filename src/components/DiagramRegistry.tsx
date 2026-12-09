import type { ReactNode } from 'react';
import {
  AbcFlowchartDiagram,
  ComponentConnectorDiagram,
  EvolutionTimelineDiagram,
  Iso9126Diagram,
  SpiralModelDiagram,
} from './TopicDiagrams';
import {
  BigDataEcosystemDiagram,
  BigDataFiveVsDiagram,
  CapTheoremDiagram,
  ClusterScaleDiagram,
  HdfsArchitectureDiagram,
  HiveArchitectureDiagram,
  MapReduceFlowDiagram,
  MongoSchemaDiagram,
  PigDataModelDiagram,
  RdbmsVsBigDataDiagram,
  RecommenderDiagram,
  SocialGraphDiagram,
} from './BigDataDiagrams';
import {
  BlockCipherModesDiagram,
  DesVsAesDiagram,
  ExtendedEuclidDiagram,
  FeistelNetworkDiagram,
  HmacDiagram,
  IpsecModesDiagram,
  KerberosDiagram,
  PgpPipelineDiagram,
  RsaFlowDiagram,
  SecurityArchitectureDiagram,
  TlsHandshakeDiagram,
  Wpa2HandshakeDiagram,
} from './CryptoDiagrams';

export function renderStudyDiagram(diagramId: string): ReactNode {
  switch (diagramId) {
    case 'cs701-spiral':
      return <SpiralModelDiagram />;
    case 'cs701-iso9126':
      return <Iso9126Diagram />;
    case 'cs701-evolution':
      return <EvolutionTimelineDiagram />;
    case 'cs701-comp-conn':
      return <ComponentConnectorDiagram />;
    case 'cs701-abc':
      return <AbcFlowchartDiagram />;
    case 'bd-5vs':
      return <BigDataFiveVsDiagram />;
    case 'bd-rdbms':
      return <RdbmsVsBigDataDiagram />;
    case 'bd-cluster':
      return <ClusterScaleDiagram />;
    case 'bd-ecosystem':
      return <BigDataEcosystemDiagram />;
    case 'bd-hdfs':
      return <HdfsArchitectureDiagram />;
    case 'bd-mapreduce':
      return <MapReduceFlowDiagram />;
    case 'bd-hive':
      return <HiveArchitectureDiagram />;
    case 'bd-pig':
      return <PigDataModelDiagram />;
    case 'bd-cap':
      return <CapTheoremDiagram />;
    case 'bd-mongo':
      return <MongoSchemaDiagram />;
    case 'bd-social':
      return <SocialGraphDiagram />;
    case 'bd-recommender':
      return <RecommenderDiagram />;
    case 'cr-security':
      return <SecurityArchitectureDiagram />;
    case 'cr-euclid':
      return <ExtendedEuclidDiagram />;
    case 'cr-feistel':
      return <FeistelNetworkDiagram />;
    case 'cr-des-aes':
      return <DesVsAesDiagram />;
    case 'cr-modes':
      return <BlockCipherModesDiagram />;
    case 'cr-rsa':
      return <RsaFlowDiagram />;
    case 'cr-hmac':
      return <HmacDiagram />;
    case 'cr-kerberos':
      return <KerberosDiagram />;
    case 'cr-tls':
      return <TlsHandshakeDiagram />;
    case 'cr-wpa2':
      return <Wpa2HandshakeDiagram />;
    case 'cr-pgp':
      return <PgpPipelineDiagram />;
    case 'cr-ipsec':
      return <IpsecModesDiagram />;
    default:
      return null;
  }
}
