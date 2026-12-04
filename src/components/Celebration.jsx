import React, { useEffect, useRef } from 'react';
import './celebration.css';

export default function Celebration({ type }) {
    const ref = useRef(null);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const canvas = ref.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth, h = window.innerHeight;
        canvas.width = w*dpr; canvas.height = h*dpr;
        ctx.scale(dpr,dpr);
        const palette = ['#bd2032','#28543e','#d6aa48','#f5d993','#fdf4dc'];
        const particles = [];
        const grand = type === 'bingo';
        function emit(x,y,count,angle,spread,power) {
            for(let i=0;i<count;i++) {
                const a=angle+(Math.random()-.5)*spread, v=power*(.45+Math.random()*.65);
                particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,size:3+Math.random()*6,rot:Math.random()*Math.PI*2,vr:(Math.random()-.5)*.22,color:palette[i%palette.length],life:1,decay:(grand?.004:.009)+Math.random()*.005,shape:i%4});
            }
        }
        if(grand) {
            emit(w*.04,h*.94,115,-.88,1.05,Math.min(w,h)*.025);
            emit(w*.96,h*.94,115,-2.26,1.05,Math.min(w,h)*.025);
            emit(w*.5,h*.28,45,-Math.PI/2,Math.PI*2,7);
        } else {
            const r=document.querySelector('.slot-cabinet')?.getBoundingClientRect();
            if(!r) return;
            emit(r.left+10,r.top+r.height*.48,34,-2.2,1.45,8);
            emit(r.right-10,r.top+r.height*.48,34,-.94,1.45,8);
        }
        let raf=0,last=0;
        function frame(now) {
            const dt=last?Math.min((now-last)/16.67,2):1; last=now;
            ctx.clearRect(0,0,w,h);
            for(const p of particles) {
                if(p.life<=0) continue;
                p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=.17*dt; p.vx*=Math.pow(.985,dt); p.rot+=p.vr*dt; p.life-=p.decay*dt;
                ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.globalAlpha=Math.max(0,Math.min(1,p.life*2)); ctx.fillStyle=p.color; ctx.strokeStyle=p.color;
                if(p.shape===0) {ctx.beginPath(); for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,r=p.size*(j%2?.45:1.3); const x=Math.cos(a)*r,y=Math.sin(a)*r; if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();ctx.fill();}
                else if(p.shape===1){ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*2,-3,-p.size*2,3,0,p.size*2);ctx.stroke();}
                else ctx.fillRect(-p.size/2,-p.size,p.size,p.size*1.7);
                ctx.restore();
            }
            if(particles.some(p=>p.life>0&&p.y<h+40)) raf=requestAnimationFrame(frame); else ctx.clearRect(0,0,w,h);
        }
        raf=requestAnimationFrame(frame);
        return ()=>{cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h);};
    }, [type]);
    return <canvas ref={ref} className={`celebration-canvas celebration-${type}`} aria-hidden="true"/>;
}
