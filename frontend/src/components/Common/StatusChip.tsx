import Chip from "@mui/material/Chip";
import { Messages } from "../../constants/Messages";

type StatusChipProps = {
  status: string;
};

const StatusChip = ({ status }: StatusChipProps) => {
  switch (status) {
    case Messages.statusChip.use:
      return <Chip label={status} color="success" size="small" />;

    case Messages.statusChip.lend:
      return <Chip label={status} color="primary" size="small" />;

    case Messages.statusChip.broken:
      return <Chip label={status} color="error" size="small" />;
  }
};

export default StatusChip;
