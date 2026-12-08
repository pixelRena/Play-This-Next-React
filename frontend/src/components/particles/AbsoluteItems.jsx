import AddGameModal from "../modal/AddGameModal"
import HelpModal from "../modal/HelpModal"
import Notification from "../notification/Notification"
import { Store } from "../../context/Store.context"
import { useContext } from "react"

// Each group is as long as the loop, so the text must be wider than the screen
// (the wrapper is 150vmax) for the loop to stay seamless
const WORDS_PER_GROUP = 10

// Two identical groups: the animation slides left by exactly one group's width,
// so the end of the loop looks the same as the start
const ScrollingText = ({ word, reverse = false }) => (
  <div
    className={`scrolling-text-wrapper${
      reverse ? " reverse" : ""
    } d-none d-sm-block`}
    aria-hidden="true"
  >
    <div className="scrolling-text">
      {[0, 1].map((group) => (
        <div className="scrolling-text-group" key={group}>
          {Array.from({ length: WORDS_PER_GROUP }, (_, i) => (
            <span key={i}>{word}</span>
          ))}
        </div>
      ))}
    </div>
  </div>
)

const AbsoluteThings = () => {
  const { state } = useContext(Store)
  const { isBacklog } = state
  return (
    <>
      <Notification />
      <HelpModal />
      <AddGameModal />
      <div className="block" />
      <ScrollingText word={isBacklog ? "BACKLOG" : "SUGGESTED"} />
      <ScrollingText word={isBacklog ? "BACKLOG" : "SUGGESTED"} reverse />
    </>
  )
}

export default AbsoluteThings
