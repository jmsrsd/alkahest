import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import { Virtuoso } from 'react-virtuoso';

import Layout from './Layout';

export type TaskPageProps = {};

function Row(props: { className?: string; children?: React.ReactNode }) {
  const { className = '', children } = props;

  return (
    <div
      className={`${className} flex flex-row gap-1 items-center overflow-hidden`}
    >
      {children}
    </div>
  );
}

function Tile() {
  return (
    <Card className="w-80 p-3 flex flex-col gap-5">
      <Row>
        <Chip className="px-3" label={`High`} />
        <Chip className="px-3" label={`Ongoing`} />
        <div className="w-full truncate text-right text-sm">{`25 Juni 2025`}</div>
      </Row>
      <Row className="gap-5">
        <div className="flex flex-col items-start overflow-hidden gap-1">
          <div className="w-full truncate font-medium">{`Lorem Ipsum: The Project of Marketing Office Directed by Jemal Rashidi`}</div>
          <LinearProgress
            className="flex flex-none w-full"
            variant="determinate"
            value={69}
          />
        </div>
        <Avatar className="min-w-[40px] flex flex-none">JR</Avatar>
      </Row>
      <Row>
        <div className="w-full truncate text-left text-sm">{`27 Juni 2025`}</div>
      </Row>
    </Card>
  );
}

export default function TaskPage(props: TaskPageProps) {
  return (
    <Layout>
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <Virtuoso
          className="w-full"
          totalCount={100}
          itemContent={(index) => {
            return (
              <div className={`w-full flex flex-row justify-center pt-3`}>
                <Tile key={index} />
              </div>
            );
          }}
        />
      </div>
    </Layout>
  );
}
