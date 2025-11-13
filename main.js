const canvas=document.querySelector(".canvas");
const ctx=canvas.getContext("2d");
canvas.style.border="2px solid";
const lines=[];
function translate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const l of lines){
        ctx.beginPath();
        ctx.lineTo(l.start.real,canvas.height-l.start.imag);
        ctx.lineTo(l.end.real,canvas.height-l.end.imag);
        ctx.stroke();
        ctx.closePath();
    }
    requestAnimationFrame(translate);
}
translate();
function hilbert(n,pos,r,c){
    //posは中心座標
    if(n==0){
        lines.push({
            start:cmath.sum(pos,cmath.prod(new complex(-r,-r),c)),
            end:cmath.sum(pos,cmath.prod(new complex(-r,r),c)),
            center:pos
        });
        lines.push({
            start:cmath.sum(pos,cmath.prod(new complex(-r,-r),c)),
            end:cmath.sum(pos,cmath.prod(new complex(r,-r),c)),
            center:pos
        });
        lines.push({
            start:cmath.sum(pos,cmath.prod(new complex(r,r),c)),
            end:cmath.sum(pos,cmath.prod(new complex(r,-r),c)),
            center:pos
        });
        return;
    }
    const s=r*Math.pow(2/3,n);
    hilbert(n-1,cmath.sum(pos,cmath.prod(new complex(-s,-s),c)),r/3,cmath.prod(c,new complex(1,0)));//左下
    hilbert(n-1,cmath.sum(pos,cmath.prod(new complex(s,-s),c)),r/3,cmath.prod(c,new complex(1,0)));//右下
    hilbert(n-1,cmath.sum(pos,cmath.prod(new complex(-s,s),c)),r/3,cmath.prod(c,new complex(0,1)));//左上
    hilbert(n-1,cmath.sum(pos,cmath.prod(new complex(s,s),c)),r/3,cmath.prod(c,new complex(0,-1)));//右上
    //接続線
    const d=r*Math.pow(1/3,n);
    var rd=(2*r*Math.pow(1/3,n))*(Math.pow(2,n)-1/2);
    lines.push({
        start:cmath.sum(pos,cmath.prod(new complex(-d,-d),c)),
        end:cmath.sum(pos,cmath.prod(new complex(d,-d),c)),
        center:pos
    });
    lines.push({
        start:cmath.sum(pos,cmath.prod(new complex(rd,d),c)),
        end:cmath.sum(pos,cmath.prod(new complex(rd,-d),c)),
        center:pos
    });
    lines.push({
        start:cmath.sum(pos,cmath.prod(new complex(-rd,d),c)),
        end:cmath.sum(pos,cmath.prod(new complex(-rd,-d),c)),
        center:pos
    });
}
function createH(n,pos,size){
    hilbert(n,new complex(canvas.width/2+pos[0],canvas.height/2+pos[1]),size*Math.pow(3/2,n),new complex(1,0));
}
for(let k=0; k<7; ++k){
//createH(k,[0,0],canvas.width/4);
}
createH(7,[0,0],canvas.width/4);