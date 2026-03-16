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
            sortType: "Selection",
            isSortDisabled: false,
            isResetDisabled: false,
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
  
    handleChange = (event) => {
        this.setState({ sortType: event.target.value });
    }
    
    timeout(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    sort() {
        const { sortType, array } = this.state;

            if (sortType === "Selection") {
                this.selectionSort();
            } else if (sortType === "Bubble") {
                this.bubbleSort();
        }
    }
  

    render() {
        const {array, sortType, isSortDisabled, isResetDisabled} = this.state;
        return (
            <div>
                <div className='buttons'>
                     <button onClick={() => this.reset()} disabled={isResetDisabled}>Reset</button>
                     <select name = "sortingOption" value={sortType} onChange={this.handleChange}>
                        <option value ="Selection">SELECTION</option>
                        <option value ="Bubble">BUBBLE</option>
                     </select>
                     <button onClick={() => this.sort()} disabled={isSortDisabled}>Sort</button>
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

    async selectionSort() {
        const {array} = this.state;
        this.setState({isResetDisabled: true});
        this.setState({isSortDisabled: true});
        for (let i = 0; i < array.length; i++) {
            let min_index = i;
            for (let n = i + 1; n < array.length; n++) {
                if (array[n] < array[min_index]) {
                    min_index = n;
                }
            }
            if (min_index !== i) {
                let temp = array[i];
                array[i] = array[min_index];
                array[min_index] = temp;
            }
            this.setState({array});
            await this.timeout(100);
        }
        this.setState({isResetDisabled:false});
        this.setState({isSortDisabled:false});
    }

    async bubbleSort() {
        const {array} = this.state;
        this.setState({isResetDisabled: true});
        this.setState({isSortDisabled: true});
        for (let i = 0; i < array.length - 1; i++) {
            let swap = false;
            for (let n = 0; n < array.length - i - 1; n++) {
                if (array[n] > array[n + 1]) {
                    let temp = array[n];
                    array[n] = array[n + 1];
                    array[n + 1] = temp;
                    swap = true;
                }
                this.setState({array});
                await this.timeout(0);
            }
            if (!swap) break;
        }
        this.setState({array})
        this.setState({isResetDisabled:false});
        this.setState({isSortDisabled:false});
    }
}