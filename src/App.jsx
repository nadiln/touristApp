import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './screens/Dashboard';
import CreateTravelPlan from './screens/CreateTravelPlan';
import ViewTravelPlans from './screens/ViewTravelPlans';
import EditTravelPlan from './screens/EditTravelPlan';
import TravelPlanDetail from './screens/TravelPlanDetail';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="create" element={<CreateTravelPlan />} />
          <Route path="plans" element={<ViewTravelPlans />} />
          <Route path="plans/:id" element={<TravelPlanDetail />} />
          <Route path="edit/:id" element={<EditTravelPlan />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
