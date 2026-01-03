import { useState } from "react";

import { log } from "../../log.js";

function HistoryItem({ count }) {
  log("<HistoryItem /> rendered", 3);

  const [selected, setSelected] = useState(false);

  function handleClick() {
    setSelected((prevSelected) => !prevSelected);
  }

  return (
    <li onClick={handleClick} className={selected ? "selected" : undefined}>
      {count}
    </li>
  );
}

export default function CounterHistory({ history }) {
  log("<CounterHistory /> rendered", 2);

  return (
    <ol>
      {history.map(
        (
          count //,index 쓰면 안됨! (모든 항목이 리렌더링) // 동적 배열에서는 key가 중요!
        ) => (
          <HistoryItem key={count.id} count={count.value} />
        )
      )}
    </ol>
  );
}
