import React from 'react';
import './SortingVisualizer.css';

const ARRAY_LENGTH = 100
const ARRAY_COLOR = "#3289a8"
const MIN_NUMBER = 5
const MAX_NUMBER = 300

export default class SortingVisualizer extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            array: [],
        }
    }
    
    componentDidMount() {
        this.reset();
    }


    reset() {
        const array = [];
        for (let i = 0; i < ARRAY_LENGTH; i++) {
            let number = Math.floor( Math.random()*  ( MAX_NUMBER - MIN_NUMBER + 1 ) + MIN_NUMBER );
            array.push(number);
        }
        this.setState({array});
    }

    sort() {

    }
    

    render() {
        const {array, sortType} = this.state;
        
        return (
            <div>
                <div className='buttons'>
                     <button onClick={() => this.reset()}>Reset</button>
                     <select name = "sortingOption" value={sortType} onChange={handleChange}>
                        <option value ="Selection">SELECTION</option>
                        <option value ="Bubble">BUBBLE</option>
                     </select>
                     <button onClick={() => this.sort()}>Sort</button>
                </div>
                <div className="array-container">
                    {array.map((value, idx) => (
                        <div
                            className="array-bar"
                            key={idx}
                            style={{
                                backgroundColor: ARRAY_COLOR,
                                height: `${value}px`,
                            }}>
                        </div>
                    ))}
                </div>
            </div>
        );
    }


}