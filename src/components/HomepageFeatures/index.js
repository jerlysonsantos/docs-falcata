import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Identificado pelo conteúdo',
    Svg: require('@site/static/img/recurso-hash.svg').default,
    description: (
      <>
        Cada arquivo é pedido pelo seu hash BLAKE3. Não importa quem o tem: o
        conteúdo é verificado durante o download.
      </>
    ),
  },
  {
    title: 'Rede local primeiro',
    Svg: require('@site/static/img/recurso-lan.svg').default,
    description: (
      <>
        Os nós se encontram por mDNS, sem configuração. A internet só entra
        como último recurso, e pode ser desligada com <code>--lan-only</code>.
      </>
    ),
  },
  {
    title: 'Feito para ser embutido',
    Svg: require('@site/static/img/recurso-daemon.svg').default,
    description: (
      <>
        Sua aplicação inicia o daemon e o controla por JSON-RPC. Há clientes
        para Node.js/Electron, Android e React Native.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
