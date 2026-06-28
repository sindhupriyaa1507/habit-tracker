<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#2563eb">
    <meta name="description" content="Daily habit tracker to build better habits">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="Habit Tracker">
    <title>Habit Tracker</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%);
            min-height: 100vh;
            padding: 1rem;
            padding-top: 3.5rem;
        }

        .container {
            max-width: 600px;
            margin: 0 auto;
        }

        header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
            color: white;
            padding: 1rem;
            text-align: center;
            z-index: 100;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        header h1 {
            font-size: 1.5rem;
            margin-bottom: 0.25rem;
        }

        .tabs {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1.5rem;
            justify-content: center;
            flex-wrap: wrap;
        }

        .tab-btn {
            padding: 0.75rem 1.25rem;
            border: 2px solid #d1d5db;
            background: white;
            border-radius: 0.5rem;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s;
            font-size: 0.95rem;
        }

        .tab-btn.active {
            background: #2563eb;
            color: white;
            border-color: #2563eb;
        }

        .tab-btn:active {
            transform: scale(0.95);
        }

        .content {
            background: white;
            border-radius: 1rem;
            padding: 1.5rem;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            margin-bottom: 1rem;
        }

        .header-text {
            text-align: center;
            margin-bottom: 2rem;
        }

        .completion-percent {
            font-size: 2.5rem;
            font-weight: bold;
            color: #2563eb;
            margin: 0.5rem 0;
        }

        .habit-item {
            padding: 1rem;
            border: 2px solid #e5e7eb;
            border-radius: 0.75rem;
            margin-bottom: 0.75rem;
            display: flex;
            align-items: center;
            gap: 1rem;
            cursor: pointer;
            transition: all 0.3s;
            user-select: none;
        }

        .habit-item.completed {
            background-color: #dcfce7;
            border-color: #22c55e;
        }

        .habit-item input[type="checkbox"] {
            width: 1.5rem;
            height: 1.5rem;
            cursor: pointer;
        }

        .habit-info {
            flex: 1;
        }

        .habit-name {
            font-weight: 600;
            color: #1f2937;
            margin-bottom: 0.25rem;
        }

        .habit-streak {
            font-size: 0.875rem;
            color: #6b7280;
        }

        .delete-btn {
            background: #ef4444;
            color: white;
            border: none;
            padding: 0.5rem 0.75rem;
            border-radius: 0.375rem;
            cursor: pointer;
            font-weight: 600;
            font-size: 1rem;
        }

        .add-habit {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1rem;
        }

        .add-habit input {
            flex: 1;
            padding: 0.75rem;
            border: 2px solid #d1d5db;
            border-radius: 0.5rem;
            font-size: 1rem;
        }

        .add-habit button {
            padding: 0.75rem 1.5rem;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 0.5rem;
            cursor: pointer;
            font-weight: 600;
            font-size: 1rem;
        }

        .habit-week {
            margin-bottom: 1.5rem;
        }

        .habit-week-name {
            font-weight: 600;
            margin-bottom: 0.5rem;
            color: #1f2937;
        }

        .day-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 0.25rem;
        }

        .day-cell {
            aspect-ratio: 1;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 0.85rem;
            background: #e5e7eb;
            color: #4b5563;
            user-select: none;
        }

        .day-cell.completed {
            background: #22c55e;
            color: white;
        }

        .day-cell:active {
            transform: scale(0.9);
        }

        .calendar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }

        .calendar-header button {
            padding: 0.5rem 1rem;
            background: #d1d5db;
            border: none;
            border-radius: 0.5rem;
            cursor: pointer;
            font-weight: 600;
        }

        .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 0.25rem;
            margin-bottom: 1rem;
        }

        .calendar-day-header {
            text-align: center;
            font-weight: 600;
            color: #6b7280;
            font-size: 0.85rem;
            padding: 0.5rem 0;
        }

        .calendar-day {
            aspect-ratio: 1;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 0.85rem;
            user-select: none;
        }

        .calendar-day.empty {
            background: #f3f4f6;
            cursor: default;
        }

        .calendar-day.zero {
            background: #e5e7eb;
            color: #6b7280;
        }

        .calendar-day.partial {
            background: #fb923c;
            color: white;
        }

        .calendar-day.half {
            background: #fbbf24;
            color: white;
        }

        .calendar-day.full {
            background: #22c55e;
            color: white;
        }

        .legend {
            font-size: 0.875rem;
            color: #6b7280;
            margin-top: 1rem;
        }

        .hidden {
            display: none;
        }

        @media (max-width: 480px) {
            body {
                padding: 0.75rem;
                padding-top: 3.5rem;
            }

            .content {
                padding: 1rem;
                border-radius: 0.75rem;
            }

            header h1 {
                font-size: 1.25rem;
            }

            .completion-percent {
                font-size: 2rem;
            }

            .tab-btn {
                padding: 0.6rem 1rem;
                font-size: 0.85rem;
            }
        }
    </style>
</head>
<body>
    <header>
        <h1>📊 Habit Tracker</h1>
    </header>

    <div class="container">
        <div class="tabs">
            <button class="tab-btn active" data-tab="daily">📅 Daily</button>
            <button class="tab-btn" data-tab="weekly">📈 Weekly</button>
            <button class="tab-btn" data-tab="monthly">📆 Monthly</button>
        </div>

        <!-- Daily View -->
        <div id="daily" class="content tab-content active">
            <div class="header-text">
                <h2 id="todayDate"></h2>
                <div class="completion-percent" id="dailyPercent">0%</div>
                <p style="color: #6b7280;">Daily Completion</p>
            </div>
            <div id="dailyHabits"></div>
        </div>

        <!-- Weekly View -->
        <div id="weekly" class="content tab-content hidden">
            <h2 style="margin-bottom: 1.5rem; color: #1f2937;">Last 7 Days</h2>
            <div id="weeklyHabits"></div>
        </div>

        <!-- Monthly View -->
        <div id="monthly" class="content tab-content hidden">
            <div class="calendar-header">
                <button id="prevMonth">← Prev</button>
                <h2 id="monthYear"></h2>
                <button id="nextMonth">Next →</button>
            </div>
            <div id="calendarGrid"></div>
            <p class="legend">🟢 100% | 🟡 50%+ | 🟠 Partial | ⚪ None</p>
        </div>

        <!-- Manage Habits -->
        <div class="content">
            <h3 style="margin-bottom: 1rem; color: #1f2937;">Manage Habits</h3>
            <div class="add-habit">
                <input type="text" id="habitInput" placeholder="Add a new habit..." maxlength="30">
                <button id="addBtn">Add</button>
            </div>
            <div id="habitsList"></div>
        </div>

        <!-- Notifications Settings -->
        <div class="content">
            <h3 style="margin-bottom: 1rem; color: #1f2937;">⏰ Daily Reminder</h3>
            <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
                <label for="reminderTime" style="font-weight: 600;">Set reminder time:</label>
                <input type="time" id="reminderTime" value="09:00" style="padding: 0.5rem; border: 2px solid #d1d5db; border-radius: 0.5rem;">
            </div>
            <button id="notificationBtn" style="padding: 0.75rem 1.5rem; background: #10b981; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">Enable Notifications</button>
            <p id="notificationStatus" style="margin-top: 0.5rem; font-size: 0.875rem; color: #6b7280;"></p>
        </div>
    </div>

    <script>
        let state = {
            habits: [],
            completions: {},
            selectedMonth: new Date(),
            reminderTime: '09:00',
            notificationsEnabled: false
        };

        async function loadData() {
            try {
                const result = await window.storage.get('habitTrackerData');
                if (result && result.value) {
                    state = JSON.parse(result.value);
                }
            } catch (e) {
                console.log('Starting fresh');
            }
            
            if (state.habits.length === 0) {
                state.habits = [
                    { id: 1, name: 'Brain Rewiring' },
                    { id: 2, name: 'Water Consumption' }
                ];
            }
            
            renderAll();
            loadNotificationState();
        }

        async function saveData() {
            try {
                await window.storage.set('habitTrackerData', JSON.stringify(state));
            } catch (e) {
                console.error('Save failed:', e);
            }
        }

        const getDateKey = (date) => date.toISOString().split('T')[0];
        const today = getDateKey(new Date());

        function getStreak(habitId) {
            let streak = 0;
            let currentDate = new Date();
            while (true) {
                const dateKey = getDateKey(currentDate);
                if (state.completions[dateKey] && state.completions[dateKey][habitId]) {
                    streak++;
                    currentDate.setDate(currentDate.getDate() - 1);
                } else {
                    break;
                }
            }
            return streak;
        }

        function getDailyCompletion(date) {
            const dateKey = getDateKey(date);
            let completed = 0;
            state.habits.forEach(h => {
                if (state.completions[dateKey] && state.completions[dateKey][h.id]) {
                    completed++;
                }
            });
            return state.habits.length > 0 ? Math.round((completed / state.habits.length) * 100) : 0;
        }

        function toggleHabit(habitId, date) {
            const dateKey = getDateKey(date);
            if (!state.completions[dateKey]) {
                state.completions[dateKey] = {};
            }
            state.completions[dateKey][habitId] = !state.completions[dateKey][habitId];
            saveData();
            renderAll();
        }

        function addHabit() {
            const input = document.getElementById('habitInput');
            if (input.value.trim()) {
                state.habits.push({
                    id: Date.now(),
                    name: input.value.trim()
                });
                input.value = '';
                saveData();
                renderAll();
            }
        }

        function deleteHabit(id) {
            state.habits = state.habits.filter(h => h.id !== id);
            saveData();
            renderAll();
        }

        function renderDaily() {
            const todayDate = new Date();
            document.getElementById('todayDate').textContent = todayDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
            document.getElementById('dailyPercent').textContent = getDailyCompletion(todayDate) + '%';

            const html = state.habits.map(habit => {
                const isCompleted = state.completions[today] && state.completions[today][habit.id];
                return '<div class="habit-item ' + (isCompleted ? 'completed' : '') + '" data-habit-id="' + habit.id + '"><input type="checkbox" ' + (isCompleted ? 'checked' : '') + '><div class="habit-info"><div class="habit-name">' + habit.name + '</div><div class="habit-streak">Streak: ' + getStreak(habit.id) + ' days 🔥</div></div></div>';
            }).join('');
            document.getElementById('dailyHabits').innerHTML = html;
        }

        function renderWeekly() {
            const days = [];
            for (let i = 6; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                days.push(d);
            }

            const html = state.habits.map(habit => {
                const dayGrid = days.map((day) => {
                    const dateKey = getDateKey(day);
                    const isCompleted = state.completions[dateKey] && state.completions[dateKey][habit.id];
                    return '<div class="day-cell ' + (isCompleted ? 'completed' : '') + '" data-habit-id="' + habit.id + '" data-date="' + dateKey + '">' + day.getDate() + '</div>';
                }).join('');

                return '<div class="habit-week"><div class="habit-week-name">' + habit.name + '</div><div class="day-grid">' + dayGrid + '</div></div>';
            }).join('');

            document.getElementById('weeklyHabits').innerHTML = html;
        }

        function renderMonthly() {
            const year = state.selectedMonth.getFullYear();
            const month = state.selectedMonth.getMonth();
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            const daysInMonth = lastDay.getDate();
            const startingDayOfWeek = firstDay.getDay();

            document.getElementById('monthYear').textContent = state.selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

            const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            let html = dayHeaders.map(d => '<div class="calendar-day-header">' + d + '</div>').join('');

            for (let i = 0; i < startingDayOfWeek; i++) {
                html += '<div class="calendar-day empty"></div>';
            }

            for (let i = 1; i <= daysInMonth; i++) {
                const date = new Date(year, month, i);
                const completion = getDailyCompletion(date);
                let className = 'calendar-day zero';
                if (completion === 100) className = 'calendar-day full';
                else if (completion >= 50) className = 'calendar-day half';
                else if (completion > 0) className = 'calendar-day partial';
                
                html += '<div class="' + className + '">' + i + '</div>';
            }

            document.getElementById('calendarGrid').innerHTML = html;
        }

        function renderHabitsList() {
            const html = state.habits.map(habit => {
                return '<div style="padding: 0.75rem; background: #f3f4f6; border-radius: 0.5rem; margin-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center;"><div><div style="font-weight: 600; color: #1f2937;">' + habit.name + '</div><div style="font-size: 0.875rem; color: #6b7280;">Best streak: ' + getStreak(habit.id) + ' days</div></div><button class="delete-btn" data-habit-id="' + habit.id + '">✕</button></div>';
            }).join('');
            document.getElementById('habitsList').innerHTML = html;
        }

        function renderAll() {
            renderDaily();
            renderWeekly();
            renderMonthly();
            renderHabitsList();
        }

        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
                e.target.classList.add('active');
                const tabId = e.target.dataset.tab;
                document.getElementById(tabId).classList.remove('hidden');
            });
        });

        document.getElementById('addBtn').addEventListener('click', addHabit);
        document.getElementById('habitInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addHabit();
        });

        document.getElementById('prevMonth').addEventListener('click', () => {
            state.selectedMonth = new Date(state.selectedMonth.getFullYear(), state.selectedMonth.getMonth() - 1);
            renderMonthly();
        });

        document.getElementById('nextMonth').addEventListener('click', () => {
            state.selectedMonth = new Date(state.selectedMonth.getFullYear(), state.selectedMonth.getMonth() + 1);
            renderMonthly();
        });

        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('habit-item')) {
                const habitId = parseInt(e.target.dataset.habitId);
                toggleHabit(habitId, new Date());
            }
            
            if (e.target.classList.contains('day-cell')) {
                const habitId = parseInt(e.target.dataset.habitId);
                const dateStr = e.target.dataset.date;
                const parts = dateStr.split('-');
                const date = new Date(parts[0], parts[1] - 1, parts[2]);
                toggleHabit(habitId, date);
            }
            
            if (e.target.classList.contains('delete-btn')) {
                const habitId = parseInt(e.target.dataset.habitId);
                deleteHabit(habitId);
            }
        });

        // Notification functions
        function requestNotificationPermission() {
            if (!('Notification' in window)) {
                document.getElementById('notificationStatus').textContent = 'Notifications not supported in your browser';
                return;
            }

            if (Notification.permission === 'granted') {
                enableNotifications();
                return;
            }

            if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(function(permission) {
                    if (permission === 'granted') {
                        enableNotifications();
                    } else {
                        document.getElementById('notificationStatus').textContent = 'Notification permission denied';
                    }
                });
            }
        }

        function enableNotifications() {
            state.notificationsEnabled = true;
            state.reminderTime = document.getElementById('reminderTime').value;
            saveData();
            document.getElementById('notificationBtn').textContent = '✓ Notifications Enabled';
            document.getElementById('notificationBtn').style.background = '#059669';
            document.getElementById('notificationStatus').textContent = 'You will get reminders at ' + state.reminderTime;
            startReminderCheck();
        }

        function startReminderCheck() {
            setInterval(function() {
                if (!state.notificationsEnabled) return;

                var now = new Date();
                var hours = String(now.getHours()).padStart(2, '0');
                var minutes = String(now.getMinutes()).padStart(2, '0');
                var currentTime = hours + ':' + minutes;
                
                if (currentTime === state.reminderTime) {
                    var today = getDateKey(new Date());
                    var completed = 0;
                    state.habits.forEach(function(h) {
                        if (state.completions[today] && state.completions[today][h.id]) {
                            completed++;
                        }
                    });
                    var total = state.habits.length;
                    
                    var notifBody = 'You have completed ' + completed + ' out of ' + total + ' habits today. Keep it up! 💪';
                    new Notification('Habit Tracker Reminder 📊', {
                        body: notifBody,
                        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%232563eb" width="100" height="100"/><text x="50" y="70" font-size="60" font-weight="bold" fill="white" text-anchor="middle">✓</text></svg>'
                    });
                }
            }, 60000);
        }

        document.getElementById('notificationBtn').addEventListener('click', requestNotificationPermission);
        document.getElementById('reminderTime').addEventListener('change', function() {
            state.reminderTime = document.getElementById('reminderTime').value;
            if (state.notificationsEnabled) {
                saveData();
                document.getElementById('notificationStatus').textContent = 'Reminder time updated to ' + state.reminderTime;
            }
        });

        // Load initial notification state
        function loadNotificationState() {
            document.getElementById('reminderTime').value = state.reminderTime;
            if (state.notificationsEnabled) {
                if (Notification.permission === 'granted') {
                    document.getElementById('notificationBtn').textContent = '✓ Notifications Enabled';
                    document.getElementById('notificationBtn').style.background = '#059669';
                    document.getElementById('notificationStatus').textContent = 'Reminders set for ' + state.reminderTime;
                    startReminderCheck();
                }
            }
        }

        loadData();
    </script>
</body>
</html>