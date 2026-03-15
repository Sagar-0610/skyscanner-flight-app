import React, { Component } from 'react';
import BpkText from 'bpk-component-text';
import BpkButton from 'bpk-component-button';
import BpkCalendar from 'bpk-component-calendar';
import format from 'date-fns/format';

// Skyscanner Styles
import 'bpk-stylesheets/base.css'; 
import 'bpk-component-calendar/all.css';

const formatDateFull = (date) => format(date, 'EEEE, do MMMM yyyy');
const formatMonth = (date) => format(date, 'MMMM yyyy');
const daysOfWeek = [
  { name: 'Sunday', nameAbbr: 'Sun', index: 0, isWeekend: true },
  { name: 'Monday', nameAbbr: 'Mon', index: 1, isWeekend: false },
  { name: 'Tuesday', nameAbbr: 'Tue', index: 2, isWeekend: false },
  { name: 'Wednesday', nameAbbr: 'Wed', index: 3, isWeekend: false },
  { name: 'Thursday', nameAbbr: 'Thu', index: 4, isWeekend: false },
  { name: 'Friday', nameAbbr: 'Fri', index: 5, isWeekend: false },
  { name: 'Saturday', nameAbbr: 'Sat', index: 6, isWeekend: true },
];

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      selectedDate: null,
    };
  }

  handleDateSelect = (date) => {
    this.setState({ selectedDate: date });
  };

  render() {
    return (
      <div className="App">
        <header>
          {/* Task Step 1: Updated Header */}
          <BpkText tagName="h1" textStyle="xxl">Flight Schedule</BpkText>
        </header>
        <main>
          {/* Task Step 3: Calendar Implementation */}
          <BpkCalendar
            id="calendar"
            onDateSelect={this.handleDateSelect}
            date={this.state.selectedDate}
            formatMonth={formatMonth}
            formatDateFull={formatDateFull}
            daysOfWeek={daysOfWeek}
            weekStartsOn={1}
            changeMonthLabel="Change month"
            nextMonthLabel="Next month"
            previousMonthLabel="Previous month"
          />
          {/* Task Step 4: Updated Button */}
          <BpkButton onClick={() => alert('Flight booked!')}>Continue</BpkButton>
        </main>
      </div>
    );
  }
}