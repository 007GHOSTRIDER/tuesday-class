// Initialization (before mount)
import React from 'react'

class CountdownTimer extends React.Component {
    static defaultProps = { countFrom: 10 }
    constructor(props) {
        super(props);
        this.state = { count: props.countFrom };
    }
    componentDidMount() {
        console.log("THIS IS THE MOUNT")
        this.interval = setInterval(() => {
            this.setState({ count: this.state.count - 1 });
        }, 1000);
    }
    componentWillUnmount() {
        console.log("UNMOUNT")
        clearInterval(this.interval);
        }

    componentDidUpdate() {
        console.log("Update!!!")
    }

    render() {
        console.log("RENDERING")
        return (
        <div style={{fontSize: '36px', marginLeft: '100px'}}>
            {this.state.count}
        </div>
        );
        }
}
export default CountdownTimer