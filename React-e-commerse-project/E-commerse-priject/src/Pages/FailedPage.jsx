import { Header } from '../compents/header';
import './NotFoundPage.css';

export function FailedPage(){
    return (
        <>
         <title>404 Page Not Found</title>
      <Header />
        <div className="not-found-message">
        Page not found
      </div>
        </>
   )
} 
