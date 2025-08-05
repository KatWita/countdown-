import './timerslist.scss'
import Timer from './Timer'
import { useEffect, useState } from 'react'

const now = new Date()
const twoWeeksFromNow = now.getTime() + 14 * 24 * 60 * 60 * 1000
const targetDate = new Date(twoWeeksFromNow)

const getRemainingTime = () => {
	const remainingTime = targetDate - new Date()
	const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24))
	const hours = Math.floor((remainingTime / (1000 * 60 * 60)) % 24)
	const minutes = Math.floor((remainingTime / (1000 * 60)) % 60)
	const seconds = Math.floor((remainingTime / 1000) % 60)

	return { days, hours, minutes, seconds }
}

const TimersList = () => {
	const [timeLeft, setTimeLeft] = useState(() => getRemainingTime())

	useEffect(() => {
		const timer = setInterval(() => {
			setTimeLeft(getRemainingTime())
		}, 1000)

		return () => {
			clearInterval(timer)
		}
	}, [])

	return (
		<main className="container">
			<Timer amount={timeLeft.days} unit="days" />
			<Timer amount={timeLeft.hours} unit="hours" />
			<Timer amount={timeLeft.minutes} unit="minutes" />
			<Timer amount={timeLeft.seconds} unit="seconds" />
		</main>
	)
}
export default TimersList
