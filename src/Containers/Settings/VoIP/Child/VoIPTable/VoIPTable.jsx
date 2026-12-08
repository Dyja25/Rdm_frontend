import { Component } from './react';
import { tNow } from "../../../../../Language/useT";
class VoIPTable extends Component{
    render(){
        return(
            <div>
                <h1>{tNow("Overzicht")}</h1>
            </div>
        )
    }
}
export default VoIPTable;