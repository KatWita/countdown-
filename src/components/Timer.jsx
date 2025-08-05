import './timer.scss'

const Counter = ({ amount, unit }) => {
	return (
		<div key={amount}>
			<div className="box-wrapper">
				<div className="box">
					<div className="box--upper">
						<p className="box__content box__content--upper">{amount}</p>
					</div>
					<div className="box--lower">
						<p className="box__content box__content--lower">{amount}</p>
					</div>
					<div className="box--upper box--upper--flip">
						<p className="box__content box__content--upper">{amount}</p>
					</div>
					<div className="box--lower box--lower--flip">
						<p className="box__content box__content--lower">{amount}</p>
					</div>
				</div>
				<div className="box__shadow"></div>
			</div>
			<p className="box__unit">{unit}</p>
		</div>
	)
}
export default Counter
