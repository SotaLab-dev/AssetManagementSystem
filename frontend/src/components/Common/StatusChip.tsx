import Chip from "@mui/material/Chip";
import { Messages } from "../../constants/Messages";

type StatusChipProps = {
  status: string;
};

/**
 * 備品の状態を色付きのチップで表示する部品。
 *
 * 状態ごとに色を固定することで、一覧のどこを見ても
 * 「緑=利用中 / 青=貸出中 / 赤=故障中」と一目で判別できるようにしている。
 *
 * @param props.status 備品の状態("利用中" / "貸出中" / "故障中")
 */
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
