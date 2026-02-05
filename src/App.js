// import logo from './logo.svg';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css';
import UserDashboard from './components/UserDashboard';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import OrderManagement from './components/Orders';
import ProductManagement from './components/Products';
import PaymentManagement from './components/Payments';
import RefundManagement from './components/Refunds';
import AddProduct from './components/AddProducts';
import AddCategory from './components/AddCategories';
import ViewProducts from './components/ViewProducts';
import UserLogin from './components/UserLogin';
import AccountAccess from './components/AccountAccess';
import Header from './components/Headers';
import UserHelp from './components/UserHelp';
import UserConsultancy from './components/UserConsultancy';
import AdminHeader from './components/AdminHeader';
import OrderDetails from './components/OrderDetails';
import Footers from './components/Footers';
import UserSignUp from './components/UserSignUp';
import OnlineStore from './components/OnlineStore';
import Account from './components/Account';
import CategoryProducts from './components/CategoryProducts';
import ProductDetails from './components/ProductDetails';
import StoreHeader from './components/StoreHeader';
import Cart from './components/Cart';
import AdminHelp from './components/AdminHelp';
import AdminConsultancy from './components/AdminConsultancy';
import ViewDetails from './components/ViewDetails';
import Address from './components/Address';
import UserPayment from './components/UserPayment';
import AboutUs from './components/AboutUs';
import ShippingPolicy from './components/ShippingPolicy';
import TermsConditions from './components/TermsConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import CancelPolicy from './components/CancelPolicy';
import ChangePassword from './components/ChangePassword';
import CheckOut from './components/CheckOut';




function App() {
  
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/userdashboard'element={<UserDashboard/>}></Route>
          <Route path='/adminlogin'element={<AdminLogin/>}></Route>
          <Route path='/admindashboard'element={<AdminDashboard/>}></Route>
          <Route path='/orders'element={<OrderManagement/>}></Route>
          <Route path='/products'element={<ProductManagement/>}></Route>
          <Route path='/payments'element={<PaymentManagement/>}></Route>
          <Route path='/refunds'element={<RefundManagement/>}></Route>
          <Route path='/addproducts'element={<AddProduct/>}></Route>
          <Route path='/addcategories'element={<AddCategory/>}></Route>
          <Route path="/viewproducts" element={<ViewProducts/>} />
          <Route path="/account" element={<Account/>} />
          <Route path='/userlogin' element={<UserLogin/>}></Route>
          <Route path='/accountaccess' element={<AccountAccess/>}></Route>
          <Route path='/headers' element={<Header/>}></Route>
          <Route path='/userhelp' element={<UserHelp/>}></Route>
          <Route path='/headers' element={<Header/>}></Route>
          <Route path='/userconsultancy' element={<UserConsultancy/>}></Route>
          <Route path='/adminheader' element={<AdminHeader/>}></Route>
            <Route path='/orderdetails' element={<OrderDetails/>}></Route>
            <Route path='/footers' element={<Footers/>}></Route>
            <Route path='/usersignup' element={<UserSignUp/>}></Route>
            <Route path='/onlinestore' element={<OnlineStore/>}></Route>
             <Route path='/category/:category' element={<CategoryProducts/>}></Route>
             <Route path='/productdetails/:id' element={<ProductDetails/>}></Route>
              <Route path='/storeheader' element={<StoreHeader/>}></Route>
               <Route path='/cart' element={<Cart/>}></Route>
               <Route path='/adminhelp' element={<AdminHelp/>}></Route>
               <Route path='/adminconsultancy' element={<AdminConsultancy/>}></Route>
               <Route path='/viewdetails' element={<ViewDetails/>}></Route>
              <Route path='/address' element={<Address/>}></Route>
                <Route path='/userpayment' element={<UserPayment/>}></Route>
                  <Route path='/aboutus' element={<AboutUs/>}></Route>
                    <Route path='/shippingpolicy' element={<ShippingPolicy/>}></Route>
                      <Route path='/termsconditions' element={<TermsConditions/>}></Route>
                        <Route path='/privacypolicy' element={<PrivacyPolicy/>}></Route>
                          <Route path='/cancelpolicy' element={<CancelPolicy/>}></Route>
                            <Route path='/changepassword' element={<ChangePassword/>}></Route>
                             <Route path='/checkout' element={<CheckOut/>}></Route>



        
        </Routes>
      </Router>
    </div>
      
  );
}

export default App;
