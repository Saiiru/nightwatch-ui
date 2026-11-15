/**
 * HeartbeatWatchdog — local supervisory state machine, with no network or telemetry.
 * Recovery callback reports that an ACTION was attempted, not that health returned.
 * Only an observed beat() confirms a healthy source after start/reset/recovery.
 */
export class HeartbeatWatchdog {
  constructor({timeoutMs=3500,intervalMs=500,maxRetries=1,now=()=>performance.now(),onChange=()=>{},onRecover=null}={}) {
    if(!Number.isFinite(timeoutMs)||timeoutMs<=0||!Number.isFinite(intervalMs)||intervalMs<=0)throw new RangeError('tempos devem ser positivos');
    if(!Number.isInteger(maxRetries)||maxRetries<0)throw new RangeError('maxRetries inválido');
    if(typeof now!=='function'||typeof onChange!=='function'||(onRecover!==null&&typeof onRecover!=='function'))throw new TypeError('callbacks inválidos');
    this.timeoutMs=timeoutMs;this.intervalMs=intervalMs;this.maxRetries=maxRetries;
    this.now=now;this.onChange=onChange;this.onRecover=onRecover;
    this.state='idle';this.lastBeat=null;this.recoverStartedAt=null;this.retries=0;this.timer=null;
  }
  #transition(next,detail) {
    if(this.state===next)return;
    this.state=next;
    this.onChange({state:next,detail,at:this.now(),retries:this.retries});
  }
  start() {
    if(this.timer!==null)return;
    this.retries=0;this.lastBeat=this.now();this.recoverStartedAt=null;
    this.#transition('waiting','Monitor ativo; aguardando primeiro heartbeat');
    this.timer=setInterval(()=>this.check(),this.intervalMs);
  }
  beat() {
    if(this.timer===null)return false;
    this.lastBeat=this.now();this.recoverStartedAt=null;this.retries=0;
    this.#transition('healthy','Heartbeat observado e confirmado');
    return true;
  }
  check() {
    if(this.timer===null||this.state==='failed')return this.state;
    const now=this.now();
    if(this.state==='recovering') {
      if(now-this.recoverStartedAt<this.timeoutMs)return this.state;
      this.#transition('stalled','Sem novo heartbeat após tentativa de recuperação');
    } else if(now-this.lastBeat<this.timeoutMs)return this.state;
    else this.#transition('stalled','Tempo limite sem heartbeat');
    if(this.onRecover&&this.retries<this.maxRetries) {
      this.retries++;
      this.recoverStartedAt=now;
      this.#transition('recovering',`Ação de recuperação ${this.retries}/${this.maxRetries}; aguardando heartbeat`);
      try {
        const accepted=this.onRecover();
        if(accepted!==true){
          if(accepted && typeof accepted.catch==='function') accepted.catch(()=>{}); // API é síncrona; evitar rejeição não tratada
          this.#transition('failed','Ação de recuperação recusada ou não confirmada');
        }
      } catch(error) {
        this.#transition('failed',`Falha no callback: ${error instanceof Error ? error.message:'erro desconhecido'}`);
      }
    } else this.#transition('failed','Limite atingido; necessária intervenção manual');
    return this.state;
  }
  reset() {
    if(this.timer===null){this.start();return;}
    this.retries=0;this.lastBeat=this.now();this.recoverStartedAt=null;
    this.#transition('waiting','Monitor reiniciado; aguardando primeiro heartbeat');
  }
  stop() {
    if(this.timer!==null)clearInterval(this.timer);
    this.timer=null;this.lastBeat=null;this.recoverStartedAt=null;this.retries=0;
    this.#transition('idle','Monitor encerrado');
  }
}
