// Compiled by ClojureScript 1.11.132 {:optimizations :none}
goog.provide('cljs.core.async');
goog.require('cljs.core');
goog.require('cljs.core.async.impl.protocols');
goog.require('cljs.core.async.impl.channels');
goog.require('cljs.core.async.impl.buffers');
goog.require('cljs.core.async.impl.timers');
goog.require('cljs.core.async.impl.dispatch');
goog.require('cljs.core.async.impl.ioc_helpers');
cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__12387 = arguments.length;
switch (G__12387) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.call(null,f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async12388 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12388 = (function (f,blockable,meta12389){
this.f = f;
this.blockable = blockable;
this.meta12389 = meta12389;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12388.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12390,meta12389__$1){
var self__ = this;
var _12390__$1 = this;
return (new cljs.core.async.t_cljs$core$async12388(self__.f,self__.blockable,meta12389__$1));
}));

(cljs.core.async.t_cljs$core$async12388.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12390){
var self__ = this;
var _12390__$1 = this;
return self__.meta12389;
}));

(cljs.core.async.t_cljs$core$async12388.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12388.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12388.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async12388.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async12388.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta12389","meta12389",-1505098084,null)], null);
}));

(cljs.core.async.t_cljs$core$async12388.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12388.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12388");

(cljs.core.async.t_cljs$core$async12388.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async12388");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12388.
 */
cljs.core.async.__GT_t_cljs$core$async12388 = (function cljs$core$async$__GT_t_cljs$core$async12388(f__$1,blockable__$1,meta12389){
return (new cljs.core.async.t_cljs$core$async12388(f__$1,blockable__$1,meta12389));
});

}

return (new cljs.core.async.t_cljs$core$async12388(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer.call(null,n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer.call(null,n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer.call(null,n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_.call(null,cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_.call(null,cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__12394 = arguments.length;
switch (G__12394) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.call(null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.call(null,buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.call(null,buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.call(null,buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.call(null,((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer.call(null,buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__12397 = arguments.length;
switch (G__12397) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.call(null,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.call(null,xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.call(null,cljs.core.async.impl.buffers.promise_buffer.call(null),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout.call(null,msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__12400 = arguments.length;
switch (G__12400) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.call(null,port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_.call(null,port,cljs.core.async.fn_handler.call(null,fn1));
if(cljs.core.truth_(ret)){
var val_12402 = cljs.core.deref.call(null,ret);
if(cljs.core.truth_(on_caller_QMARK_)){
fn1.call(null,val_12402);
} else {
cljs.core.async.impl.dispatch.run.call(null,(function (){
return fn1.call(null,val_12402);
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.call(null,cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn0 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn0 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__12404 = arguments.length;
switch (G__12404) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_.call(null,port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5821__auto__)){
var ret = temp__5821__auto__;
return cljs.core.deref.call(null,ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.call(null,port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_.call(null,port,val,cljs.core.async.fn_handler.call(null,fn1));
if(cljs.core.truth_(temp__5821__auto__)){
var retb = temp__5821__auto__;
var ret = cljs.core.deref.call(null,retb);
if(cljs.core.truth_(on_caller_QMARK_)){
fn1.call(null,ret);
} else {
cljs.core.async.impl.dispatch.run.call(null,(function (){
return fn1.call(null,ret);
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_.call(null,port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___12406 = n;
var x_12407 = (0);
while(true){
if((x_12407 < n__5593__auto___12406)){
(a[x_12407] = (0));

var G__12408 = (x_12407 + (1));
x_12407 = G__12408;
continue;
} else {
}
break;
}

var i = (1);
while(true){
if(cljs.core._EQ_.call(null,i,n)){
return a;
} else {
var j = cljs.core.rand_int.call(null,i);
(a[i] = (a[j]));

(a[j] = i);

var G__12409 = (i + (1));
i = G__12409;
continue;
}
break;
}
});
cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.call(null,true);
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async12410 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12410 = (function (flag,meta12411){
this.flag = flag;
this.meta12411 = meta12411;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12410.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12412,meta12411__$1){
var self__ = this;
var _12412__$1 = this;
return (new cljs.core.async.t_cljs$core$async12410(self__.flag,meta12411__$1));
}));

(cljs.core.async.t_cljs$core$async12410.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12412){
var self__ = this;
var _12412__$1 = this;
return self__.meta12411;
}));

(cljs.core.async.t_cljs$core$async12410.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12410.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref.call(null,self__.flag);
}));

(cljs.core.async.t_cljs$core$async12410.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12410.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_.call(null,self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async12410.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta12411","meta12411",-1703641508,null)], null);
}));

(cljs.core.async.t_cljs$core$async12410.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12410.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12410");

(cljs.core.async.t_cljs$core$async12410.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async12410");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12410.
 */
cljs.core.async.__GT_t_cljs$core$async12410 = (function cljs$core$async$alt_flag_$___GT_t_cljs$core$async12410(flag__$1,meta12411){
return (new cljs.core.async.t_cljs$core$async12410(flag__$1,meta12411));
});

}

return (new cljs.core.async.t_cljs$core$async12410(flag,cljs.core.PersistentArrayMap.EMPTY));
});
cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async12413 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12413 = (function (flag,cb,meta12414){
this.flag = flag;
this.cb = cb;
this.meta12414 = meta12414;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12413.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12415,meta12414__$1){
var self__ = this;
var _12415__$1 = this;
return (new cljs.core.async.t_cljs$core$async12413(self__.flag,self__.cb,meta12414__$1));
}));

(cljs.core.async.t_cljs$core$async12413.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12415){
var self__ = this;
var _12415__$1 = this;
return self__.meta12414;
}));

(cljs.core.async.t_cljs$core$async12413.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12413.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_.call(null,self__.flag);
}));

(cljs.core.async.t_cljs$core$async12413.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async12413.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit.call(null,self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async12413.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta12414","meta12414",1193045945,null)], null);
}));

(cljs.core.async.t_cljs$core$async12413.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12413.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12413");

(cljs.core.async.t_cljs$core$async12413.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async12413");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12413.
 */
cljs.core.async.__GT_t_cljs$core$async12413 = (function cljs$core$async$alt_handler_$___GT_t_cljs$core$async12413(flag__$1,cb__$1,meta12414){
return (new cljs.core.async.t_cljs$core$async12413(flag__$1,cb__$1,meta12414));
});

}

return (new cljs.core.async.t_cljs$core$async12413(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
var flag = cljs.core.async.alt_flag.call(null);
var n = cljs.core.count.call(null,ports);
var idxs = cljs.core.async.random_array.call(null,n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.call(null,ports,idx);
var wport = ((cljs.core.vector_QMARK_.call(null,port))?port.call(null,(0)):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = port.call(null,(1));
return cljs.core.async.impl.protocols.put_BANG_.call(null,wport,val,cljs.core.async.alt_handler.call(null,flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12416_SHARP_){
return fret.call(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12416_SHARP_,wport], null));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_.call(null,port,cljs.core.async.alt_handler.call(null,flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__12417_SHARP_){
return fret.call(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__12417_SHARP_,port], null));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box.call(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref.call(null,vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__12418 = (i + (1));
i = G__12418;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_.call(null,opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5823__auto__ = (function (){var and__5000__auto__ = cljs.core.async.impl.protocols.active_QMARK_.call(null,flag);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.async.impl.protocols.commit.call(null,flag);
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var got = temp__5823__auto__;
return cljs.core.async.impl.channels.box.call(null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___12423 = arguments.length;
var i__5727__auto___12424 = (0);
while(true){
if((i__5727__auto___12424 < len__5726__auto___12423)){
args__5732__auto__.push((arguments[i__5727__auto___12424]));

var G__12425 = (i__5727__auto___12424 + (1));
i__5727__auto___12424 = G__12425;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__12421){
var map__12422 = p__12421;
var map__12422__$1 = cljs.core.__destructure_map.call(null,map__12422);
var opts = map__12422__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq12419){
var G__12420 = cljs.core.first.call(null,seq12419);
var seq12419__$1 = cljs.core.next.call(null,seq12419);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12420,seq12419__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_.call(null,port,val,cljs.core.async.fn_handler.call(null,cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref.call(null,ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_.call(null,port,cljs.core.async.fn_handler.call(null,cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref.call(null,ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__12427 = arguments.length;
switch (G__12427) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.call(null,from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__12327__auto___12473 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_12451){
var state_val_12452 = (state_12451[(1)]);
if((state_val_12452 === (7))){
var inst_12447 = (state_12451[(2)]);
var state_12451__$1 = state_12451;
var statearr_12453_12474 = state_12451__$1;
(statearr_12453_12474[(2)] = inst_12447);

(statearr_12453_12474[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (1))){
var state_12451__$1 = state_12451;
var statearr_12454_12475 = state_12451__$1;
(statearr_12454_12475[(2)] = null);

(statearr_12454_12475[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (4))){
var inst_12430 = (state_12451[(7)]);
var inst_12430__$1 = (state_12451[(2)]);
var inst_12431 = (inst_12430__$1 == null);
var state_12451__$1 = (function (){var statearr_12455 = state_12451;
(statearr_12455[(7)] = inst_12430__$1);

return statearr_12455;
})();
if(cljs.core.truth_(inst_12431)){
var statearr_12456_12476 = state_12451__$1;
(statearr_12456_12476[(1)] = (5));

} else {
var statearr_12457_12477 = state_12451__$1;
(statearr_12457_12477[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (13))){
var state_12451__$1 = state_12451;
var statearr_12458_12478 = state_12451__$1;
(statearr_12458_12478[(2)] = null);

(statearr_12458_12478[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (6))){
var inst_12430 = (state_12451[(7)]);
var state_12451__$1 = state_12451;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_12451__$1,(11),to,inst_12430);
} else {
if((state_val_12452 === (3))){
var inst_12449 = (state_12451[(2)]);
var state_12451__$1 = state_12451;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12451__$1,inst_12449);
} else {
if((state_val_12452 === (12))){
var state_12451__$1 = state_12451;
var statearr_12459_12479 = state_12451__$1;
(statearr_12459_12479[(2)] = null);

(statearr_12459_12479[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (2))){
var state_12451__$1 = state_12451;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12451__$1,(4),from);
} else {
if((state_val_12452 === (11))){
var inst_12440 = (state_12451[(2)]);
var state_12451__$1 = state_12451;
if(cljs.core.truth_(inst_12440)){
var statearr_12460_12480 = state_12451__$1;
(statearr_12460_12480[(1)] = (12));

} else {
var statearr_12461_12481 = state_12451__$1;
(statearr_12461_12481[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (9))){
var state_12451__$1 = state_12451;
var statearr_12462_12482 = state_12451__$1;
(statearr_12462_12482[(2)] = null);

(statearr_12462_12482[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (5))){
var state_12451__$1 = state_12451;
if(cljs.core.truth_(close_QMARK_)){
var statearr_12463_12483 = state_12451__$1;
(statearr_12463_12483[(1)] = (8));

} else {
var statearr_12464_12484 = state_12451__$1;
(statearr_12464_12484[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (14))){
var inst_12445 = (state_12451[(2)]);
var state_12451__$1 = state_12451;
var statearr_12465_12485 = state_12451__$1;
(statearr_12465_12485[(2)] = inst_12445);

(statearr_12465_12485[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (10))){
var inst_12437 = (state_12451[(2)]);
var state_12451__$1 = state_12451;
var statearr_12466_12486 = state_12451__$1;
(statearr_12466_12486[(2)] = inst_12437);

(statearr_12466_12486[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12452 === (8))){
var inst_12434 = cljs.core.async.close_BANG_.call(null,to);
var state_12451__$1 = state_12451;
var statearr_12467_12487 = state_12451__$1;
(statearr_12467_12487[(2)] = inst_12434);

(statearr_12467_12487[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_12468 = [null,null,null,null,null,null,null,null];
(statearr_12468[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_12468[(1)] = (1));

return statearr_12468;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_12451){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12451);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12469){if((e12469 instanceof Object)){
var ex__12234__auto__ = e12469;
var statearr_12470_12488 = state_12451;
(statearr_12470_12488[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12451);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12469;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12489 = state_12451;
state_12451 = G__12489;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_12451){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_12451);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_12471 = f__12328__auto__.call(null);
(statearr_12471[(6)] = c__12327__auto___12473);

return statearr_12471;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.call(null,n);
var results = cljs.core.async.chan.call(null,n);
var process__$1 = (function (p__12490){
var vec__12491 = p__12490;
var v = cljs.core.nth.call(null,vec__12491,(0),null);
var p = cljs.core.nth.call(null,vec__12491,(1),null);
var job = vec__12491;
if((job == null)){
cljs.core.async.close_BANG_.call(null,results);

return null;
} else {
var res = cljs.core.async.chan.call(null,(1),xf,ex_handler);
var c__12327__auto___12662 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_12498){
var state_val_12499 = (state_12498[(1)]);
if((state_val_12499 === (1))){
var state_12498__$1 = state_12498;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_12498__$1,(2),res,v);
} else {
if((state_val_12499 === (2))){
var inst_12495 = (state_12498[(2)]);
var inst_12496 = cljs.core.async.close_BANG_.call(null,res);
var state_12498__$1 = (function (){var statearr_12500 = state_12498;
(statearr_12500[(7)] = inst_12495);

return statearr_12500;
})();
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12498__$1,inst_12496);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0 = (function (){
var statearr_12501 = [null,null,null,null,null,null,null,null];
(statearr_12501[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__);

(statearr_12501[(1)] = (1));

return statearr_12501;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1 = (function (state_12498){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12498);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12502){if((e12502 instanceof Object)){
var ex__12234__auto__ = e12502;
var statearr_12503_12663 = state_12498;
(statearr_12503_12663[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12498);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12502;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12664 = state_12498;
state_12498 = G__12664;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = function(state_12498){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1.call(this,state_12498);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_12504 = f__12328__auto__.call(null);
(statearr_12504[(6)] = c__12327__auto___12662);

return statearr_12504;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


cljs.core.async.put_BANG_.call(null,p,res);

return true;
}
});
var async = (function (p__12505){
var vec__12506 = p__12505;
var v = cljs.core.nth.call(null,vec__12506,(0),null);
var p = cljs.core.nth.call(null,vec__12506,(1),null);
var job = vec__12506;
if((job == null)){
cljs.core.async.close_BANG_.call(null,results);

return null;
} else {
var res = cljs.core.async.chan.call(null,(1));
xf.call(null,v,res);

cljs.core.async.put_BANG_.call(null,p,res);

return true;
}
});
var n__5593__auto___12665 = n;
var __12666 = (0);
while(true){
if((__12666 < n__5593__auto___12665)){
var G__12509_12667 = type;
var G__12509_12668__$1 = (((G__12509_12667 instanceof cljs.core.Keyword))?G__12509_12667.fqn:null);
switch (G__12509_12668__$1) {
case "compute":
var c__12327__auto___12670 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,((function (__12666,c__12327__auto___12670,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async){
return (function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = ((function (__12666,c__12327__auto___12670,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async){
return (function (state_12522){
var state_val_12523 = (state_12522[(1)]);
if((state_val_12523 === (1))){
var state_12522__$1 = state_12522;
var statearr_12524_12671 = state_12522__$1;
(statearr_12524_12671[(2)] = null);

(statearr_12524_12671[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12523 === (2))){
var state_12522__$1 = state_12522;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12522__$1,(4),jobs);
} else {
if((state_val_12523 === (3))){
var inst_12520 = (state_12522[(2)]);
var state_12522__$1 = state_12522;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12522__$1,inst_12520);
} else {
if((state_val_12523 === (4))){
var inst_12512 = (state_12522[(2)]);
var inst_12513 = process__$1.call(null,inst_12512);
var state_12522__$1 = state_12522;
if(cljs.core.truth_(inst_12513)){
var statearr_12525_12672 = state_12522__$1;
(statearr_12525_12672[(1)] = (5));

} else {
var statearr_12526_12673 = state_12522__$1;
(statearr_12526_12673[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12523 === (5))){
var state_12522__$1 = state_12522;
var statearr_12527_12674 = state_12522__$1;
(statearr_12527_12674[(2)] = null);

(statearr_12527_12674[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12523 === (6))){
var state_12522__$1 = state_12522;
var statearr_12528_12675 = state_12522__$1;
(statearr_12528_12675[(2)] = null);

(statearr_12528_12675[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12523 === (7))){
var inst_12518 = (state_12522[(2)]);
var state_12522__$1 = state_12522;
var statearr_12529_12676 = state_12522__$1;
(statearr_12529_12676[(2)] = inst_12518);

(statearr_12529_12676[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__12666,c__12327__auto___12670,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async))
;
return ((function (__12666,switch__12230__auto__,c__12327__auto___12670,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0 = (function (){
var statearr_12530 = [null,null,null,null,null,null,null];
(statearr_12530[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__);

(statearr_12530[(1)] = (1));

return statearr_12530;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1 = (function (state_12522){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12522);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12531){if((e12531 instanceof Object)){
var ex__12234__auto__ = e12531;
var statearr_12532_12677 = state_12522;
(statearr_12532_12677[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12522);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12531;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12678 = state_12522;
state_12522 = G__12678;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = function(state_12522){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1.call(this,state_12522);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__;
})()
;})(__12666,switch__12230__auto__,c__12327__auto___12670,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async))
})();
var state__12329__auto__ = (function (){var statearr_12533 = f__12328__auto__.call(null);
(statearr_12533[(6)] = c__12327__auto___12670);

return statearr_12533;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
});})(__12666,c__12327__auto___12670,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async))
);


break;
case "async":
var c__12327__auto___12679 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,((function (__12666,c__12327__auto___12679,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async){
return (function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = ((function (__12666,c__12327__auto___12679,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async){
return (function (state_12546){
var state_val_12547 = (state_12546[(1)]);
if((state_val_12547 === (1))){
var state_12546__$1 = state_12546;
var statearr_12548_12680 = state_12546__$1;
(statearr_12548_12680[(2)] = null);

(statearr_12548_12680[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12547 === (2))){
var state_12546__$1 = state_12546;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12546__$1,(4),jobs);
} else {
if((state_val_12547 === (3))){
var inst_12544 = (state_12546[(2)]);
var state_12546__$1 = state_12546;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12546__$1,inst_12544);
} else {
if((state_val_12547 === (4))){
var inst_12536 = (state_12546[(2)]);
var inst_12537 = async.call(null,inst_12536);
var state_12546__$1 = state_12546;
if(cljs.core.truth_(inst_12537)){
var statearr_12549_12681 = state_12546__$1;
(statearr_12549_12681[(1)] = (5));

} else {
var statearr_12550_12682 = state_12546__$1;
(statearr_12550_12682[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12547 === (5))){
var state_12546__$1 = state_12546;
var statearr_12551_12683 = state_12546__$1;
(statearr_12551_12683[(2)] = null);

(statearr_12551_12683[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12547 === (6))){
var state_12546__$1 = state_12546;
var statearr_12552_12684 = state_12546__$1;
(statearr_12552_12684[(2)] = null);

(statearr_12552_12684[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12547 === (7))){
var inst_12542 = (state_12546[(2)]);
var state_12546__$1 = state_12546;
var statearr_12553_12685 = state_12546__$1;
(statearr_12553_12685[(2)] = inst_12542);

(statearr_12553_12685[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__12666,c__12327__auto___12679,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async))
;
return ((function (__12666,switch__12230__auto__,c__12327__auto___12679,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0 = (function (){
var statearr_12554 = [null,null,null,null,null,null,null];
(statearr_12554[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__);

(statearr_12554[(1)] = (1));

return statearr_12554;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1 = (function (state_12546){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12546);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12555){if((e12555 instanceof Object)){
var ex__12234__auto__ = e12555;
var statearr_12556_12686 = state_12546;
(statearr_12556_12686[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12546);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12555;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12687 = state_12546;
state_12546 = G__12687;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = function(state_12546){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1.call(this,state_12546);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__;
})()
;})(__12666,switch__12230__auto__,c__12327__auto___12679,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async))
})();
var state__12329__auto__ = (function (){var statearr_12557 = f__12328__auto__.call(null);
(statearr_12557[(6)] = c__12327__auto___12679);

return statearr_12557;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
});})(__12666,c__12327__auto___12679,G__12509_12667,G__12509_12668__$1,n__5593__auto___12665,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__12509_12668__$1)].join('')));

}

var G__12688 = (__12666 + (1));
__12666 = G__12688;
continue;
} else {
}
break;
}

var c__12327__auto___12689 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_12579){
var state_val_12580 = (state_12579[(1)]);
if((state_val_12580 === (7))){
var inst_12575 = (state_12579[(2)]);
var state_12579__$1 = state_12579;
var statearr_12581_12690 = state_12579__$1;
(statearr_12581_12690[(2)] = inst_12575);

(statearr_12581_12690[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12580 === (1))){
var state_12579__$1 = state_12579;
var statearr_12582_12691 = state_12579__$1;
(statearr_12582_12691[(2)] = null);

(statearr_12582_12691[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12580 === (4))){
var inst_12560 = (state_12579[(7)]);
var inst_12560__$1 = (state_12579[(2)]);
var inst_12561 = (inst_12560__$1 == null);
var state_12579__$1 = (function (){var statearr_12583 = state_12579;
(statearr_12583[(7)] = inst_12560__$1);

return statearr_12583;
})();
if(cljs.core.truth_(inst_12561)){
var statearr_12584_12692 = state_12579__$1;
(statearr_12584_12692[(1)] = (5));

} else {
var statearr_12585_12693 = state_12579__$1;
(statearr_12585_12693[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12580 === (6))){
var inst_12565 = (state_12579[(8)]);
var inst_12560 = (state_12579[(7)]);
var inst_12565__$1 = cljs.core.async.chan.call(null,(1));
var inst_12566 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_12567 = [inst_12560,inst_12565__$1];
var inst_12568 = (new cljs.core.PersistentVector(null,2,(5),inst_12566,inst_12567,null));
var state_12579__$1 = (function (){var statearr_12586 = state_12579;
(statearr_12586[(8)] = inst_12565__$1);

return statearr_12586;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_12579__$1,(8),jobs,inst_12568);
} else {
if((state_val_12580 === (3))){
var inst_12577 = (state_12579[(2)]);
var state_12579__$1 = state_12579;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12579__$1,inst_12577);
} else {
if((state_val_12580 === (2))){
var state_12579__$1 = state_12579;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12579__$1,(4),from);
} else {
if((state_val_12580 === (9))){
var inst_12572 = (state_12579[(2)]);
var state_12579__$1 = (function (){var statearr_12587 = state_12579;
(statearr_12587[(9)] = inst_12572);

return statearr_12587;
})();
var statearr_12588_12694 = state_12579__$1;
(statearr_12588_12694[(2)] = null);

(statearr_12588_12694[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12580 === (5))){
var inst_12563 = cljs.core.async.close_BANG_.call(null,jobs);
var state_12579__$1 = state_12579;
var statearr_12589_12695 = state_12579__$1;
(statearr_12589_12695[(2)] = inst_12563);

(statearr_12589_12695[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12580 === (8))){
var inst_12565 = (state_12579[(8)]);
var inst_12570 = (state_12579[(2)]);
var state_12579__$1 = (function (){var statearr_12590 = state_12579;
(statearr_12590[(10)] = inst_12570);

return statearr_12590;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_12579__$1,(9),results,inst_12565);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0 = (function (){
var statearr_12591 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_12591[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__);

(statearr_12591[(1)] = (1));

return statearr_12591;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1 = (function (state_12579){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12579);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12592){if((e12592 instanceof Object)){
var ex__12234__auto__ = e12592;
var statearr_12593_12696 = state_12579;
(statearr_12593_12696[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12579);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12592;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12697 = state_12579;
state_12579 = G__12697;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = function(state_12579){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1.call(this,state_12579);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_12594 = f__12328__auto__.call(null);
(statearr_12594[(6)] = c__12327__auto___12689);

return statearr_12594;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_12632){
var state_val_12633 = (state_12632[(1)]);
if((state_val_12633 === (7))){
var inst_12628 = (state_12632[(2)]);
var state_12632__$1 = state_12632;
var statearr_12634_12698 = state_12632__$1;
(statearr_12634_12698[(2)] = inst_12628);

(statearr_12634_12698[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (20))){
var state_12632__$1 = state_12632;
var statearr_12635_12699 = state_12632__$1;
(statearr_12635_12699[(2)] = null);

(statearr_12635_12699[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (1))){
var state_12632__$1 = state_12632;
var statearr_12636_12700 = state_12632__$1;
(statearr_12636_12700[(2)] = null);

(statearr_12636_12700[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (4))){
var inst_12597 = (state_12632[(7)]);
var inst_12597__$1 = (state_12632[(2)]);
var inst_12598 = (inst_12597__$1 == null);
var state_12632__$1 = (function (){var statearr_12637 = state_12632;
(statearr_12637[(7)] = inst_12597__$1);

return statearr_12637;
})();
if(cljs.core.truth_(inst_12598)){
var statearr_12638_12701 = state_12632__$1;
(statearr_12638_12701[(1)] = (5));

} else {
var statearr_12639_12702 = state_12632__$1;
(statearr_12639_12702[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (15))){
var inst_12610 = (state_12632[(8)]);
var state_12632__$1 = state_12632;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_12632__$1,(18),to,inst_12610);
} else {
if((state_val_12633 === (21))){
var inst_12623 = (state_12632[(2)]);
var state_12632__$1 = state_12632;
var statearr_12640_12703 = state_12632__$1;
(statearr_12640_12703[(2)] = inst_12623);

(statearr_12640_12703[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (13))){
var inst_12625 = (state_12632[(2)]);
var state_12632__$1 = (function (){var statearr_12641 = state_12632;
(statearr_12641[(9)] = inst_12625);

return statearr_12641;
})();
var statearr_12642_12704 = state_12632__$1;
(statearr_12642_12704[(2)] = null);

(statearr_12642_12704[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (6))){
var inst_12597 = (state_12632[(7)]);
var state_12632__$1 = state_12632;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12632__$1,(11),inst_12597);
} else {
if((state_val_12633 === (17))){
var inst_12618 = (state_12632[(2)]);
var state_12632__$1 = state_12632;
if(cljs.core.truth_(inst_12618)){
var statearr_12643_12705 = state_12632__$1;
(statearr_12643_12705[(1)] = (19));

} else {
var statearr_12644_12706 = state_12632__$1;
(statearr_12644_12706[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (3))){
var inst_12630 = (state_12632[(2)]);
var state_12632__$1 = state_12632;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12632__$1,inst_12630);
} else {
if((state_val_12633 === (12))){
var inst_12607 = (state_12632[(10)]);
var state_12632__$1 = state_12632;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12632__$1,(14),inst_12607);
} else {
if((state_val_12633 === (2))){
var state_12632__$1 = state_12632;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12632__$1,(4),results);
} else {
if((state_val_12633 === (19))){
var state_12632__$1 = state_12632;
var statearr_12645_12707 = state_12632__$1;
(statearr_12645_12707[(2)] = null);

(statearr_12645_12707[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (11))){
var inst_12607 = (state_12632[(2)]);
var state_12632__$1 = (function (){var statearr_12646 = state_12632;
(statearr_12646[(10)] = inst_12607);

return statearr_12646;
})();
var statearr_12647_12708 = state_12632__$1;
(statearr_12647_12708[(2)] = null);

(statearr_12647_12708[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (9))){
var state_12632__$1 = state_12632;
var statearr_12648_12709 = state_12632__$1;
(statearr_12648_12709[(2)] = null);

(statearr_12648_12709[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (5))){
var state_12632__$1 = state_12632;
if(cljs.core.truth_(close_QMARK_)){
var statearr_12649_12710 = state_12632__$1;
(statearr_12649_12710[(1)] = (8));

} else {
var statearr_12650_12711 = state_12632__$1;
(statearr_12650_12711[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (14))){
var inst_12612 = (state_12632[(11)]);
var inst_12610 = (state_12632[(8)]);
var inst_12610__$1 = (state_12632[(2)]);
var inst_12611 = (inst_12610__$1 == null);
var inst_12612__$1 = cljs.core.not.call(null,inst_12611);
var state_12632__$1 = (function (){var statearr_12651 = state_12632;
(statearr_12651[(11)] = inst_12612__$1);

(statearr_12651[(8)] = inst_12610__$1);

return statearr_12651;
})();
if(inst_12612__$1){
var statearr_12652_12712 = state_12632__$1;
(statearr_12652_12712[(1)] = (15));

} else {
var statearr_12653_12713 = state_12632__$1;
(statearr_12653_12713[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (16))){
var inst_12612 = (state_12632[(11)]);
var state_12632__$1 = state_12632;
var statearr_12654_12714 = state_12632__$1;
(statearr_12654_12714[(2)] = inst_12612);

(statearr_12654_12714[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (10))){
var inst_12604 = (state_12632[(2)]);
var state_12632__$1 = state_12632;
var statearr_12655_12715 = state_12632__$1;
(statearr_12655_12715[(2)] = inst_12604);

(statearr_12655_12715[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (18))){
var inst_12615 = (state_12632[(2)]);
var state_12632__$1 = state_12632;
var statearr_12656_12716 = state_12632__$1;
(statearr_12656_12716[(2)] = inst_12615);

(statearr_12656_12716[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12633 === (8))){
var inst_12601 = cljs.core.async.close_BANG_.call(null,to);
var state_12632__$1 = state_12632;
var statearr_12657_12717 = state_12632__$1;
(statearr_12657_12717[(2)] = inst_12601);

(statearr_12657_12717[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0 = (function (){
var statearr_12658 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_12658[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__);

(statearr_12658[(1)] = (1));

return statearr_12658;
});
var cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1 = (function (state_12632){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12632);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12659){if((e12659 instanceof Object)){
var ex__12234__auto__ = e12659;
var statearr_12660_12718 = state_12632;
(statearr_12660_12718[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12632);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12659;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12719 = state_12632;
state_12632 = G__12719;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__ = function(state_12632){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1.call(this,state_12632);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__12231__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_12661 = f__12328__auto__.call(null);
(statearr_12661[(6)] = c__12327__auto__);

return statearr_12661;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). af must close!
 *   the channel before returning.  The presumption is that af will
 *   return immediately, having launched some asynchronous operation
 *   whose completion/callback will manipulate the result channel. Outputs
 *   will be returned in order relative to  the inputs. By default, the to
 *   channel will be closed when the from channel closes, but can be
 *   determined by the close?  parameter. Will stop consuming the from
 *   channel if the to channel closes.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__12721 = arguments.length;
switch (G__12721) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.call(null,n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_.call(null,n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__12724 = arguments.length;
switch (G__12724) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.call(null,n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.call(null,n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_.call(null,n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__12727 = arguments.length;
switch (G__12727) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.call(null,p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.call(null,t_buf_or_n);
var fc = cljs.core.async.chan.call(null,f_buf_or_n);
var c__12327__auto___12776 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_12753){
var state_val_12754 = (state_12753[(1)]);
if((state_val_12754 === (7))){
var inst_12749 = (state_12753[(2)]);
var state_12753__$1 = state_12753;
var statearr_12755_12777 = state_12753__$1;
(statearr_12755_12777[(2)] = inst_12749);

(statearr_12755_12777[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (1))){
var state_12753__$1 = state_12753;
var statearr_12756_12778 = state_12753__$1;
(statearr_12756_12778[(2)] = null);

(statearr_12756_12778[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (4))){
var inst_12730 = (state_12753[(7)]);
var inst_12730__$1 = (state_12753[(2)]);
var inst_12731 = (inst_12730__$1 == null);
var state_12753__$1 = (function (){var statearr_12757 = state_12753;
(statearr_12757[(7)] = inst_12730__$1);

return statearr_12757;
})();
if(cljs.core.truth_(inst_12731)){
var statearr_12758_12779 = state_12753__$1;
(statearr_12758_12779[(1)] = (5));

} else {
var statearr_12759_12780 = state_12753__$1;
(statearr_12759_12780[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (13))){
var state_12753__$1 = state_12753;
var statearr_12760_12781 = state_12753__$1;
(statearr_12760_12781[(2)] = null);

(statearr_12760_12781[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (6))){
var inst_12730 = (state_12753[(7)]);
var inst_12736 = p.call(null,inst_12730);
var state_12753__$1 = state_12753;
if(cljs.core.truth_(inst_12736)){
var statearr_12761_12782 = state_12753__$1;
(statearr_12761_12782[(1)] = (9));

} else {
var statearr_12762_12783 = state_12753__$1;
(statearr_12762_12783[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (3))){
var inst_12751 = (state_12753[(2)]);
var state_12753__$1 = state_12753;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12753__$1,inst_12751);
} else {
if((state_val_12754 === (12))){
var state_12753__$1 = state_12753;
var statearr_12763_12784 = state_12753__$1;
(statearr_12763_12784[(2)] = null);

(statearr_12763_12784[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (2))){
var state_12753__$1 = state_12753;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12753__$1,(4),ch);
} else {
if((state_val_12754 === (11))){
var inst_12730 = (state_12753[(7)]);
var inst_12740 = (state_12753[(2)]);
var state_12753__$1 = state_12753;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_12753__$1,(8),inst_12740,inst_12730);
} else {
if((state_val_12754 === (9))){
var state_12753__$1 = state_12753;
var statearr_12764_12785 = state_12753__$1;
(statearr_12764_12785[(2)] = tc);

(statearr_12764_12785[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (5))){
var inst_12733 = cljs.core.async.close_BANG_.call(null,tc);
var inst_12734 = cljs.core.async.close_BANG_.call(null,fc);
var state_12753__$1 = (function (){var statearr_12765 = state_12753;
(statearr_12765[(8)] = inst_12733);

return statearr_12765;
})();
var statearr_12766_12786 = state_12753__$1;
(statearr_12766_12786[(2)] = inst_12734);

(statearr_12766_12786[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (14))){
var inst_12747 = (state_12753[(2)]);
var state_12753__$1 = state_12753;
var statearr_12767_12787 = state_12753__$1;
(statearr_12767_12787[(2)] = inst_12747);

(statearr_12767_12787[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (10))){
var state_12753__$1 = state_12753;
var statearr_12768_12788 = state_12753__$1;
(statearr_12768_12788[(2)] = fc);

(statearr_12768_12788[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12754 === (8))){
var inst_12742 = (state_12753[(2)]);
var state_12753__$1 = state_12753;
if(cljs.core.truth_(inst_12742)){
var statearr_12769_12789 = state_12753__$1;
(statearr_12769_12789[(1)] = (12));

} else {
var statearr_12770_12790 = state_12753__$1;
(statearr_12770_12790[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_12771 = [null,null,null,null,null,null,null,null,null];
(statearr_12771[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_12771[(1)] = (1));

return statearr_12771;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_12753){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12753);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12772){if((e12772 instanceof Object)){
var ex__12234__auto__ = e12772;
var statearr_12773_12791 = state_12753;
(statearr_12773_12791[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12753);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12772;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12792 = state_12753;
state_12753 = G__12792;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_12753){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_12753);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_12774 = f__12328__auto__.call(null);
(statearr_12774[(6)] = c__12327__auto___12776);

return statearr_12774;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_12813){
var state_val_12814 = (state_12813[(1)]);
if((state_val_12814 === (7))){
var inst_12809 = (state_12813[(2)]);
var state_12813__$1 = state_12813;
var statearr_12815_12833 = state_12813__$1;
(statearr_12815_12833[(2)] = inst_12809);

(statearr_12815_12833[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12814 === (1))){
var inst_12793 = init;
var state_12813__$1 = (function (){var statearr_12816 = state_12813;
(statearr_12816[(7)] = inst_12793);

return statearr_12816;
})();
var statearr_12817_12834 = state_12813__$1;
(statearr_12817_12834[(2)] = null);

(statearr_12817_12834[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12814 === (4))){
var inst_12796 = (state_12813[(8)]);
var inst_12796__$1 = (state_12813[(2)]);
var inst_12797 = (inst_12796__$1 == null);
var state_12813__$1 = (function (){var statearr_12818 = state_12813;
(statearr_12818[(8)] = inst_12796__$1);

return statearr_12818;
})();
if(cljs.core.truth_(inst_12797)){
var statearr_12819_12835 = state_12813__$1;
(statearr_12819_12835[(1)] = (5));

} else {
var statearr_12820_12836 = state_12813__$1;
(statearr_12820_12836[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12814 === (6))){
var inst_12796 = (state_12813[(8)]);
var inst_12793 = (state_12813[(7)]);
var inst_12800 = (state_12813[(9)]);
var inst_12800__$1 = f.call(null,inst_12793,inst_12796);
var inst_12801 = cljs.core.reduced_QMARK_.call(null,inst_12800__$1);
var state_12813__$1 = (function (){var statearr_12821 = state_12813;
(statearr_12821[(9)] = inst_12800__$1);

return statearr_12821;
})();
if(inst_12801){
var statearr_12822_12837 = state_12813__$1;
(statearr_12822_12837[(1)] = (8));

} else {
var statearr_12823_12838 = state_12813__$1;
(statearr_12823_12838[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12814 === (3))){
var inst_12811 = (state_12813[(2)]);
var state_12813__$1 = state_12813;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12813__$1,inst_12811);
} else {
if((state_val_12814 === (2))){
var state_12813__$1 = state_12813;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12813__$1,(4),ch);
} else {
if((state_val_12814 === (9))){
var inst_12800 = (state_12813[(9)]);
var inst_12793 = inst_12800;
var state_12813__$1 = (function (){var statearr_12824 = state_12813;
(statearr_12824[(7)] = inst_12793);

return statearr_12824;
})();
var statearr_12825_12839 = state_12813__$1;
(statearr_12825_12839[(2)] = null);

(statearr_12825_12839[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12814 === (5))){
var inst_12793 = (state_12813[(7)]);
var state_12813__$1 = state_12813;
var statearr_12826_12840 = state_12813__$1;
(statearr_12826_12840[(2)] = inst_12793);

(statearr_12826_12840[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12814 === (10))){
var inst_12807 = (state_12813[(2)]);
var state_12813__$1 = state_12813;
var statearr_12827_12841 = state_12813__$1;
(statearr_12827_12841[(2)] = inst_12807);

(statearr_12827_12841[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12814 === (8))){
var inst_12800 = (state_12813[(9)]);
var inst_12803 = cljs.core.deref.call(null,inst_12800);
var state_12813__$1 = state_12813;
var statearr_12828_12842 = state_12813__$1;
(statearr_12828_12842[(2)] = inst_12803);

(statearr_12828_12842[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__12231__auto__ = null;
var cljs$core$async$reduce_$_state_machine__12231__auto____0 = (function (){
var statearr_12829 = [null,null,null,null,null,null,null,null,null,null];
(statearr_12829[(0)] = cljs$core$async$reduce_$_state_machine__12231__auto__);

(statearr_12829[(1)] = (1));

return statearr_12829;
});
var cljs$core$async$reduce_$_state_machine__12231__auto____1 = (function (state_12813){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12813);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12830){if((e12830 instanceof Object)){
var ex__12234__auto__ = e12830;
var statearr_12831_12843 = state_12813;
(statearr_12831_12843[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12813);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12830;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12844 = state_12813;
state_12813 = G__12844;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__12231__auto__ = function(state_12813){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__12231__auto____1.call(this,state_12813);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__12231__auto____0;
cljs$core$async$reduce_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__12231__auto____1;
return cljs$core$async$reduce_$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_12832 = f__12328__auto__.call(null);
(statearr_12832[(6)] = c__12327__auto__);

return statearr_12832;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = xform.call(null,f);
var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_12850){
var state_val_12851 = (state_12850[(1)]);
if((state_val_12851 === (1))){
var inst_12845 = cljs.core.async.reduce.call(null,f__$1,init,ch);
var state_12850__$1 = state_12850;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_12850__$1,(2),inst_12845);
} else {
if((state_val_12851 === (2))){
var inst_12847 = (state_12850[(2)]);
var inst_12848 = f__$1.call(null,inst_12847);
var state_12850__$1 = state_12850;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12850__$1,inst_12848);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__12231__auto__ = null;
var cljs$core$async$transduce_$_state_machine__12231__auto____0 = (function (){
var statearr_12852 = [null,null,null,null,null,null,null];
(statearr_12852[(0)] = cljs$core$async$transduce_$_state_machine__12231__auto__);

(statearr_12852[(1)] = (1));

return statearr_12852;
});
var cljs$core$async$transduce_$_state_machine__12231__auto____1 = (function (state_12850){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12850);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12853){if((e12853 instanceof Object)){
var ex__12234__auto__ = e12853;
var statearr_12854_12856 = state_12850;
(statearr_12854_12856[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12850);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12853;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12857 = state_12850;
state_12850 = G__12857;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__12231__auto__ = function(state_12850){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__12231__auto____1.call(this,state_12850);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__12231__auto____0;
cljs$core$async$transduce_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__12231__auto____1;
return cljs$core$async$transduce_$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_12855 = f__12328__auto__.call(null);
(statearr_12855[(6)] = c__12327__auto__);

return statearr_12855;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__12859 = arguments.length;
switch (G__12859) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan.call(null,ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_12884){
var state_val_12885 = (state_12884[(1)]);
if((state_val_12885 === (7))){
var inst_12866 = (state_12884[(2)]);
var state_12884__$1 = state_12884;
var statearr_12886_12907 = state_12884__$1;
(statearr_12886_12907[(2)] = inst_12866);

(statearr_12886_12907[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (1))){
var inst_12860 = cljs.core.seq.call(null,coll);
var inst_12861 = inst_12860;
var state_12884__$1 = (function (){var statearr_12887 = state_12884;
(statearr_12887[(7)] = inst_12861);

return statearr_12887;
})();
var statearr_12888_12908 = state_12884__$1;
(statearr_12888_12908[(2)] = null);

(statearr_12888_12908[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (4))){
var inst_12861 = (state_12884[(7)]);
var inst_12864 = cljs.core.first.call(null,inst_12861);
var state_12884__$1 = state_12884;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_12884__$1,(7),ch,inst_12864);
} else {
if((state_val_12885 === (13))){
var inst_12878 = (state_12884[(2)]);
var state_12884__$1 = state_12884;
var statearr_12889_12909 = state_12884__$1;
(statearr_12889_12909[(2)] = inst_12878);

(statearr_12889_12909[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (6))){
var inst_12869 = (state_12884[(2)]);
var state_12884__$1 = state_12884;
if(cljs.core.truth_(inst_12869)){
var statearr_12890_12910 = state_12884__$1;
(statearr_12890_12910[(1)] = (8));

} else {
var statearr_12891_12911 = state_12884__$1;
(statearr_12891_12911[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (3))){
var inst_12882 = (state_12884[(2)]);
var state_12884__$1 = state_12884;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_12884__$1,inst_12882);
} else {
if((state_val_12885 === (12))){
var state_12884__$1 = state_12884;
var statearr_12892_12912 = state_12884__$1;
(statearr_12892_12912[(2)] = null);

(statearr_12892_12912[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (2))){
var inst_12861 = (state_12884[(7)]);
var state_12884__$1 = state_12884;
if(cljs.core.truth_(inst_12861)){
var statearr_12893_12913 = state_12884__$1;
(statearr_12893_12913[(1)] = (4));

} else {
var statearr_12894_12914 = state_12884__$1;
(statearr_12894_12914[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (11))){
var inst_12875 = cljs.core.async.close_BANG_.call(null,ch);
var state_12884__$1 = state_12884;
var statearr_12895_12915 = state_12884__$1;
(statearr_12895_12915[(2)] = inst_12875);

(statearr_12895_12915[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (9))){
var state_12884__$1 = state_12884;
if(cljs.core.truth_(close_QMARK_)){
var statearr_12896_12916 = state_12884__$1;
(statearr_12896_12916[(1)] = (11));

} else {
var statearr_12897_12917 = state_12884__$1;
(statearr_12897_12917[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (5))){
var inst_12861 = (state_12884[(7)]);
var state_12884__$1 = state_12884;
var statearr_12898_12918 = state_12884__$1;
(statearr_12898_12918[(2)] = inst_12861);

(statearr_12898_12918[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (10))){
var inst_12880 = (state_12884[(2)]);
var state_12884__$1 = state_12884;
var statearr_12899_12919 = state_12884__$1;
(statearr_12899_12919[(2)] = inst_12880);

(statearr_12899_12919[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_12885 === (8))){
var inst_12861 = (state_12884[(7)]);
var inst_12871 = cljs.core.next.call(null,inst_12861);
var inst_12861__$1 = inst_12871;
var state_12884__$1 = (function (){var statearr_12900 = state_12884;
(statearr_12900[(7)] = inst_12861__$1);

return statearr_12900;
})();
var statearr_12901_12920 = state_12884__$1;
(statearr_12901_12920[(2)] = null);

(statearr_12901_12920[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_12902 = [null,null,null,null,null,null,null,null];
(statearr_12902[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_12902[(1)] = (1));

return statearr_12902;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_12884){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_12884);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e12903){if((e12903 instanceof Object)){
var ex__12234__auto__ = e12903;
var statearr_12904_12921 = state_12884;
(statearr_12904_12921[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_12884);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e12903;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__12922 = state_12884;
state_12884 = G__12922;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_12884){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_12884);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_12905 = f__12328__auto__.call(null);
(statearr_12905[(6)] = c__12327__auto__);

return statearr_12905;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
var ch = cljs.core.async.chan.call(null,cljs.core.bounded_count.call(null,(100),coll));
cljs.core.async.onto_chan.call(null,ch,coll);

return ch;
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_12923 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,_);
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,_);
} else {
throw cljs.core.missing_protocol.call(null,"Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_12923.call(null,_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_12924 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,m,ch,close_QMARK_);
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,m,ch,close_QMARK_);
} else {
throw cljs.core.missing_protocol.call(null,"Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_12924.call(null,m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_12925 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,m,ch);
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,m,ch);
} else {
throw cljs.core.missing_protocol.call(null,"Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_12925.call(null,m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_12926 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,m);
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,m);
} else {
throw cljs.core.missing_protocol.call(null,"Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_12926.call(null,m);
}
});

/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.call(null,cljs.core.PersistentArrayMap.EMPTY);
var m = (function (){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async12927 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async12927 = (function (ch,cs,meta12928){
this.ch = ch;
this.cs = cs;
this.meta12928 = meta12928;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async12927.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_12929,meta12928__$1){
var self__ = this;
var _12929__$1 = this;
return (new cljs.core.async.t_cljs$core$async12927(self__.ch,self__.cs,meta12928__$1));
}));

(cljs.core.async.t_cljs$core$async12927.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_12929){
var self__ = this;
var _12929__$1 = this;
return self__.meta12928;
}));

(cljs.core.async.t_cljs$core$async12927.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12927.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async12927.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async12927.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.call(null,self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async12927.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.call(null,self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async12927.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_.call(null,self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async12927.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta12928","meta12928",-1054017104,null)], null);
}));

(cljs.core.async.t_cljs$core$async12927.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async12927.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async12927");

(cljs.core.async.t_cljs$core$async12927.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async12927");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async12927.
 */
cljs.core.async.__GT_t_cljs$core$async12927 = (function cljs$core$async$mult_$___GT_t_cljs$core$async12927(ch__$1,cs__$1,meta12928){
return (new cljs.core.async.t_cljs$core$async12927(ch__$1,cs__$1,meta12928));
});

}

return (new cljs.core.async.t_cljs$core$async12927(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
})()
;
var dchan = cljs.core.async.chan.call(null,(1));
var dctr = cljs.core.atom.call(null,null);
var done = (function (_){
if((cljs.core.swap_BANG_.call(null,dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.call(null,dchan,true);
} else {
return null;
}
});
var c__12327__auto___13149 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13064){
var state_val_13065 = (state_13064[(1)]);
if((state_val_13065 === (7))){
var inst_13060 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13066_13150 = state_13064__$1;
(statearr_13066_13150[(2)] = inst_13060);

(statearr_13066_13150[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (20))){
var inst_12963 = (state_13064[(7)]);
var inst_12975 = cljs.core.first.call(null,inst_12963);
var inst_12976 = cljs.core.nth.call(null,inst_12975,(0),null);
var inst_12977 = cljs.core.nth.call(null,inst_12975,(1),null);
var state_13064__$1 = (function (){var statearr_13067 = state_13064;
(statearr_13067[(8)] = inst_12976);

return statearr_13067;
})();
if(cljs.core.truth_(inst_12977)){
var statearr_13068_13151 = state_13064__$1;
(statearr_13068_13151[(1)] = (22));

} else {
var statearr_13069_13152 = state_13064__$1;
(statearr_13069_13152[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (27))){
var inst_13007 = (state_13064[(9)]);
var inst_13005 = (state_13064[(10)]);
var inst_13012 = (state_13064[(11)]);
var inst_12932 = (state_13064[(12)]);
var inst_13012__$1 = cljs.core._nth.call(null,inst_13005,inst_13007);
var inst_13013 = cljs.core.async.put_BANG_.call(null,inst_13012__$1,inst_12932,done);
var state_13064__$1 = (function (){var statearr_13070 = state_13064;
(statearr_13070[(11)] = inst_13012__$1);

return statearr_13070;
})();
if(cljs.core.truth_(inst_13013)){
var statearr_13071_13153 = state_13064__$1;
(statearr_13071_13153[(1)] = (30));

} else {
var statearr_13072_13154 = state_13064__$1;
(statearr_13072_13154[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (1))){
var state_13064__$1 = state_13064;
var statearr_13073_13155 = state_13064__$1;
(statearr_13073_13155[(2)] = null);

(statearr_13073_13155[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (24))){
var inst_12963 = (state_13064[(7)]);
var inst_12982 = (state_13064[(2)]);
var inst_12983 = cljs.core.next.call(null,inst_12963);
var inst_12941 = inst_12983;
var inst_12942 = null;
var inst_12943 = (0);
var inst_12944 = (0);
var state_13064__$1 = (function (){var statearr_13074 = state_13064;
(statearr_13074[(13)] = inst_12944);

(statearr_13074[(14)] = inst_12942);

(statearr_13074[(15)] = inst_12943);

(statearr_13074[(16)] = inst_12982);

(statearr_13074[(17)] = inst_12941);

return statearr_13074;
})();
var statearr_13075_13156 = state_13064__$1;
(statearr_13075_13156[(2)] = null);

(statearr_13075_13156[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (39))){
var state_13064__$1 = state_13064;
var statearr_13079_13157 = state_13064__$1;
(statearr_13079_13157[(2)] = null);

(statearr_13079_13157[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (4))){
var inst_12932 = (state_13064[(12)]);
var inst_12932__$1 = (state_13064[(2)]);
var inst_12933 = (inst_12932__$1 == null);
var state_13064__$1 = (function (){var statearr_13080 = state_13064;
(statearr_13080[(12)] = inst_12932__$1);

return statearr_13080;
})();
if(cljs.core.truth_(inst_12933)){
var statearr_13081_13158 = state_13064__$1;
(statearr_13081_13158[(1)] = (5));

} else {
var statearr_13082_13159 = state_13064__$1;
(statearr_13082_13159[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (15))){
var inst_12944 = (state_13064[(13)]);
var inst_12942 = (state_13064[(14)]);
var inst_12943 = (state_13064[(15)]);
var inst_12941 = (state_13064[(17)]);
var inst_12959 = (state_13064[(2)]);
var inst_12960 = (inst_12944 + (1));
var tmp13076 = inst_12942;
var tmp13077 = inst_12943;
var tmp13078 = inst_12941;
var inst_12941__$1 = tmp13078;
var inst_12942__$1 = tmp13076;
var inst_12943__$1 = tmp13077;
var inst_12944__$1 = inst_12960;
var state_13064__$1 = (function (){var statearr_13083 = state_13064;
(statearr_13083[(18)] = inst_12959);

(statearr_13083[(13)] = inst_12944__$1);

(statearr_13083[(14)] = inst_12942__$1);

(statearr_13083[(15)] = inst_12943__$1);

(statearr_13083[(17)] = inst_12941__$1);

return statearr_13083;
})();
var statearr_13084_13160 = state_13064__$1;
(statearr_13084_13160[(2)] = null);

(statearr_13084_13160[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (21))){
var inst_12986 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13088_13161 = state_13064__$1;
(statearr_13088_13161[(2)] = inst_12986);

(statearr_13088_13161[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (31))){
var inst_13012 = (state_13064[(11)]);
var inst_13016 = done.call(null,null);
var inst_13017 = cljs.core.async.untap_STAR_.call(null,m,inst_13012);
var state_13064__$1 = (function (){var statearr_13089 = state_13064;
(statearr_13089[(19)] = inst_13016);

return statearr_13089;
})();
var statearr_13090_13162 = state_13064__$1;
(statearr_13090_13162[(2)] = inst_13017);

(statearr_13090_13162[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (32))){
var inst_13007 = (state_13064[(9)]);
var inst_13005 = (state_13064[(10)]);
var inst_13004 = (state_13064[(20)]);
var inst_13006 = (state_13064[(21)]);
var inst_13019 = (state_13064[(2)]);
var inst_13020 = (inst_13007 + (1));
var tmp13085 = inst_13005;
var tmp13086 = inst_13004;
var tmp13087 = inst_13006;
var inst_13004__$1 = tmp13086;
var inst_13005__$1 = tmp13085;
var inst_13006__$1 = tmp13087;
var inst_13007__$1 = inst_13020;
var state_13064__$1 = (function (){var statearr_13091 = state_13064;
(statearr_13091[(9)] = inst_13007__$1);

(statearr_13091[(22)] = inst_13019);

(statearr_13091[(10)] = inst_13005__$1);

(statearr_13091[(20)] = inst_13004__$1);

(statearr_13091[(21)] = inst_13006__$1);

return statearr_13091;
})();
var statearr_13092_13163 = state_13064__$1;
(statearr_13092_13163[(2)] = null);

(statearr_13092_13163[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (40))){
var inst_13032 = (state_13064[(23)]);
var inst_13036 = done.call(null,null);
var inst_13037 = cljs.core.async.untap_STAR_.call(null,m,inst_13032);
var state_13064__$1 = (function (){var statearr_13093 = state_13064;
(statearr_13093[(24)] = inst_13036);

return statearr_13093;
})();
var statearr_13094_13164 = state_13064__$1;
(statearr_13094_13164[(2)] = inst_13037);

(statearr_13094_13164[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (33))){
var inst_13023 = (state_13064[(25)]);
var inst_13025 = cljs.core.chunked_seq_QMARK_.call(null,inst_13023);
var state_13064__$1 = state_13064;
if(inst_13025){
var statearr_13095_13165 = state_13064__$1;
(statearr_13095_13165[(1)] = (36));

} else {
var statearr_13096_13166 = state_13064__$1;
(statearr_13096_13166[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (13))){
var inst_12953 = (state_13064[(26)]);
var inst_12956 = cljs.core.async.close_BANG_.call(null,inst_12953);
var state_13064__$1 = state_13064;
var statearr_13097_13167 = state_13064__$1;
(statearr_13097_13167[(2)] = inst_12956);

(statearr_13097_13167[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (22))){
var inst_12976 = (state_13064[(8)]);
var inst_12979 = cljs.core.async.close_BANG_.call(null,inst_12976);
var state_13064__$1 = state_13064;
var statearr_13098_13168 = state_13064__$1;
(statearr_13098_13168[(2)] = inst_12979);

(statearr_13098_13168[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (36))){
var inst_13023 = (state_13064[(25)]);
var inst_13027 = cljs.core.chunk_first.call(null,inst_13023);
var inst_13028 = cljs.core.chunk_rest.call(null,inst_13023);
var inst_13029 = cljs.core.count.call(null,inst_13027);
var inst_13004 = inst_13028;
var inst_13005 = inst_13027;
var inst_13006 = inst_13029;
var inst_13007 = (0);
var state_13064__$1 = (function (){var statearr_13099 = state_13064;
(statearr_13099[(9)] = inst_13007);

(statearr_13099[(10)] = inst_13005);

(statearr_13099[(20)] = inst_13004);

(statearr_13099[(21)] = inst_13006);

return statearr_13099;
})();
var statearr_13100_13169 = state_13064__$1;
(statearr_13100_13169[(2)] = null);

(statearr_13100_13169[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (41))){
var inst_13023 = (state_13064[(25)]);
var inst_13039 = (state_13064[(2)]);
var inst_13040 = cljs.core.next.call(null,inst_13023);
var inst_13004 = inst_13040;
var inst_13005 = null;
var inst_13006 = (0);
var inst_13007 = (0);
var state_13064__$1 = (function (){var statearr_13101 = state_13064;
(statearr_13101[(9)] = inst_13007);

(statearr_13101[(10)] = inst_13005);

(statearr_13101[(20)] = inst_13004);

(statearr_13101[(27)] = inst_13039);

(statearr_13101[(21)] = inst_13006);

return statearr_13101;
})();
var statearr_13102_13170 = state_13064__$1;
(statearr_13102_13170[(2)] = null);

(statearr_13102_13170[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (43))){
var state_13064__$1 = state_13064;
var statearr_13103_13171 = state_13064__$1;
(statearr_13103_13171[(2)] = null);

(statearr_13103_13171[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (29))){
var inst_13048 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13104_13172 = state_13064__$1;
(statearr_13104_13172[(2)] = inst_13048);

(statearr_13104_13172[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (44))){
var inst_13057 = (state_13064[(2)]);
var state_13064__$1 = (function (){var statearr_13105 = state_13064;
(statearr_13105[(28)] = inst_13057);

return statearr_13105;
})();
var statearr_13106_13173 = state_13064__$1;
(statearr_13106_13173[(2)] = null);

(statearr_13106_13173[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (6))){
var inst_12996 = (state_13064[(29)]);
var inst_12995 = cljs.core.deref.call(null,cs);
var inst_12996__$1 = cljs.core.keys.call(null,inst_12995);
var inst_12997 = cljs.core.count.call(null,inst_12996__$1);
var inst_12998 = cljs.core.reset_BANG_.call(null,dctr,inst_12997);
var inst_13003 = cljs.core.seq.call(null,inst_12996__$1);
var inst_13004 = inst_13003;
var inst_13005 = null;
var inst_13006 = (0);
var inst_13007 = (0);
var state_13064__$1 = (function (){var statearr_13107 = state_13064;
(statearr_13107[(9)] = inst_13007);

(statearr_13107[(10)] = inst_13005);

(statearr_13107[(30)] = inst_12998);

(statearr_13107[(20)] = inst_13004);

(statearr_13107[(29)] = inst_12996__$1);

(statearr_13107[(21)] = inst_13006);

return statearr_13107;
})();
var statearr_13108_13174 = state_13064__$1;
(statearr_13108_13174[(2)] = null);

(statearr_13108_13174[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (28))){
var inst_13023 = (state_13064[(25)]);
var inst_13004 = (state_13064[(20)]);
var inst_13023__$1 = cljs.core.seq.call(null,inst_13004);
var state_13064__$1 = (function (){var statearr_13109 = state_13064;
(statearr_13109[(25)] = inst_13023__$1);

return statearr_13109;
})();
if(inst_13023__$1){
var statearr_13110_13175 = state_13064__$1;
(statearr_13110_13175[(1)] = (33));

} else {
var statearr_13111_13176 = state_13064__$1;
(statearr_13111_13176[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (25))){
var inst_13007 = (state_13064[(9)]);
var inst_13006 = (state_13064[(21)]);
var inst_13009 = (inst_13007 < inst_13006);
var inst_13010 = inst_13009;
var state_13064__$1 = state_13064;
if(cljs.core.truth_(inst_13010)){
var statearr_13112_13177 = state_13064__$1;
(statearr_13112_13177[(1)] = (27));

} else {
var statearr_13113_13178 = state_13064__$1;
(statearr_13113_13178[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (34))){
var state_13064__$1 = state_13064;
var statearr_13114_13179 = state_13064__$1;
(statearr_13114_13179[(2)] = null);

(statearr_13114_13179[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (17))){
var state_13064__$1 = state_13064;
var statearr_13115_13180 = state_13064__$1;
(statearr_13115_13180[(2)] = null);

(statearr_13115_13180[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (3))){
var inst_13062 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13064__$1,inst_13062);
} else {
if((state_val_13065 === (12))){
var inst_12991 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13116_13181 = state_13064__$1;
(statearr_13116_13181[(2)] = inst_12991);

(statearr_13116_13181[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (2))){
var state_13064__$1 = state_13064;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_13064__$1,(4),ch);
} else {
if((state_val_13065 === (23))){
var state_13064__$1 = state_13064;
var statearr_13117_13182 = state_13064__$1;
(statearr_13117_13182[(2)] = null);

(statearr_13117_13182[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (35))){
var inst_13046 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13118_13183 = state_13064__$1;
(statearr_13118_13183[(2)] = inst_13046);

(statearr_13118_13183[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (19))){
var inst_12963 = (state_13064[(7)]);
var inst_12967 = cljs.core.chunk_first.call(null,inst_12963);
var inst_12968 = cljs.core.chunk_rest.call(null,inst_12963);
var inst_12969 = cljs.core.count.call(null,inst_12967);
var inst_12941 = inst_12968;
var inst_12942 = inst_12967;
var inst_12943 = inst_12969;
var inst_12944 = (0);
var state_13064__$1 = (function (){var statearr_13119 = state_13064;
(statearr_13119[(13)] = inst_12944);

(statearr_13119[(14)] = inst_12942);

(statearr_13119[(15)] = inst_12943);

(statearr_13119[(17)] = inst_12941);

return statearr_13119;
})();
var statearr_13120_13184 = state_13064__$1;
(statearr_13120_13184[(2)] = null);

(statearr_13120_13184[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (11))){
var inst_12963 = (state_13064[(7)]);
var inst_12941 = (state_13064[(17)]);
var inst_12963__$1 = cljs.core.seq.call(null,inst_12941);
var state_13064__$1 = (function (){var statearr_13121 = state_13064;
(statearr_13121[(7)] = inst_12963__$1);

return statearr_13121;
})();
if(inst_12963__$1){
var statearr_13122_13185 = state_13064__$1;
(statearr_13122_13185[(1)] = (16));

} else {
var statearr_13123_13186 = state_13064__$1;
(statearr_13123_13186[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (9))){
var inst_12993 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13124_13187 = state_13064__$1;
(statearr_13124_13187[(2)] = inst_12993);

(statearr_13124_13187[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (5))){
var inst_12939 = cljs.core.deref.call(null,cs);
var inst_12940 = cljs.core.seq.call(null,inst_12939);
var inst_12941 = inst_12940;
var inst_12942 = null;
var inst_12943 = (0);
var inst_12944 = (0);
var state_13064__$1 = (function (){var statearr_13125 = state_13064;
(statearr_13125[(13)] = inst_12944);

(statearr_13125[(14)] = inst_12942);

(statearr_13125[(15)] = inst_12943);

(statearr_13125[(17)] = inst_12941);

return statearr_13125;
})();
var statearr_13126_13188 = state_13064__$1;
(statearr_13126_13188[(2)] = null);

(statearr_13126_13188[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (14))){
var state_13064__$1 = state_13064;
var statearr_13127_13189 = state_13064__$1;
(statearr_13127_13189[(2)] = null);

(statearr_13127_13189[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (45))){
var inst_13054 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13128_13190 = state_13064__$1;
(statearr_13128_13190[(2)] = inst_13054);

(statearr_13128_13190[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (26))){
var inst_12996 = (state_13064[(29)]);
var inst_13050 = (state_13064[(2)]);
var inst_13051 = cljs.core.seq.call(null,inst_12996);
var state_13064__$1 = (function (){var statearr_13129 = state_13064;
(statearr_13129[(31)] = inst_13050);

return statearr_13129;
})();
if(inst_13051){
var statearr_13130_13191 = state_13064__$1;
(statearr_13130_13191[(1)] = (42));

} else {
var statearr_13131_13192 = state_13064__$1;
(statearr_13131_13192[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (16))){
var inst_12963 = (state_13064[(7)]);
var inst_12965 = cljs.core.chunked_seq_QMARK_.call(null,inst_12963);
var state_13064__$1 = state_13064;
if(inst_12965){
var statearr_13132_13193 = state_13064__$1;
(statearr_13132_13193[(1)] = (19));

} else {
var statearr_13133_13194 = state_13064__$1;
(statearr_13133_13194[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (38))){
var inst_13043 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13134_13195 = state_13064__$1;
(statearr_13134_13195[(2)] = inst_13043);

(statearr_13134_13195[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (30))){
var state_13064__$1 = state_13064;
var statearr_13135_13196 = state_13064__$1;
(statearr_13135_13196[(2)] = null);

(statearr_13135_13196[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (10))){
var inst_12944 = (state_13064[(13)]);
var inst_12942 = (state_13064[(14)]);
var inst_12952 = cljs.core._nth.call(null,inst_12942,inst_12944);
var inst_12953 = cljs.core.nth.call(null,inst_12952,(0),null);
var inst_12954 = cljs.core.nth.call(null,inst_12952,(1),null);
var state_13064__$1 = (function (){var statearr_13136 = state_13064;
(statearr_13136[(26)] = inst_12953);

return statearr_13136;
})();
if(cljs.core.truth_(inst_12954)){
var statearr_13137_13197 = state_13064__$1;
(statearr_13137_13197[(1)] = (13));

} else {
var statearr_13138_13198 = state_13064__$1;
(statearr_13138_13198[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (18))){
var inst_12989 = (state_13064[(2)]);
var state_13064__$1 = state_13064;
var statearr_13139_13199 = state_13064__$1;
(statearr_13139_13199[(2)] = inst_12989);

(statearr_13139_13199[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (42))){
var state_13064__$1 = state_13064;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_13064__$1,(45),dchan);
} else {
if((state_val_13065 === (37))){
var inst_13023 = (state_13064[(25)]);
var inst_13032 = (state_13064[(23)]);
var inst_12932 = (state_13064[(12)]);
var inst_13032__$1 = cljs.core.first.call(null,inst_13023);
var inst_13033 = cljs.core.async.put_BANG_.call(null,inst_13032__$1,inst_12932,done);
var state_13064__$1 = (function (){var statearr_13140 = state_13064;
(statearr_13140[(23)] = inst_13032__$1);

return statearr_13140;
})();
if(cljs.core.truth_(inst_13033)){
var statearr_13141_13200 = state_13064__$1;
(statearr_13141_13200[(1)] = (39));

} else {
var statearr_13142_13201 = state_13064__$1;
(statearr_13142_13201[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13065 === (8))){
var inst_12944 = (state_13064[(13)]);
var inst_12943 = (state_13064[(15)]);
var inst_12946 = (inst_12944 < inst_12943);
var inst_12947 = inst_12946;
var state_13064__$1 = state_13064;
if(cljs.core.truth_(inst_12947)){
var statearr_13143_13202 = state_13064__$1;
(statearr_13143_13202[(1)] = (10));

} else {
var statearr_13144_13203 = state_13064__$1;
(statearr_13144_13203[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__12231__auto__ = null;
var cljs$core$async$mult_$_state_machine__12231__auto____0 = (function (){
var statearr_13145 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13145[(0)] = cljs$core$async$mult_$_state_machine__12231__auto__);

(statearr_13145[(1)] = (1));

return statearr_13145;
});
var cljs$core$async$mult_$_state_machine__12231__auto____1 = (function (state_13064){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13064);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e13146){if((e13146 instanceof Object)){
var ex__12234__auto__ = e13146;
var statearr_13147_13204 = state_13064;
(statearr_13147_13204[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13064);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e13146;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13205 = state_13064;
state_13064 = G__13205;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__12231__auto__ = function(state_13064){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__12231__auto____1.call(this,state_13064);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__12231__auto____0;
cljs$core$async$mult_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__12231__auto____1;
return cljs$core$async$mult_$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_13148 = f__12328__auto__.call(null);
(statearr_13148[(6)] = c__12327__auto___13149);

return statearr_13148;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__13207 = arguments.length;
switch (G__13207) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.call(null,mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_.call(null,mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_.call(null,mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_.call(null,mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_13209 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,m,ch);
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,m,ch);
} else {
throw cljs.core.missing_protocol.call(null,"Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_13209.call(null,m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_13210 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,m,ch);
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,m,ch);
} else {
throw cljs.core.missing_protocol.call(null,"Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_13210.call(null,m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_13211 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,m);
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,m);
} else {
throw cljs.core.missing_protocol.call(null,"Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_13211.call(null,m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_13212 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,m,state_map);
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,m,state_map);
} else {
throw cljs.core.missing_protocol.call(null,"Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_13212.call(null,m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_13213 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,m,mode);
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,m,mode);
} else {
throw cljs.core.missing_protocol.call(null,"Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_13213.call(null,m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___13223 = arguments.length;
var i__5727__auto___13224 = (0);
while(true){
if((i__5727__auto___13224 < len__5726__auto___13223)){
args__5732__auto__.push((arguments[i__5727__auto___13224]));

var G__13225 = (i__5727__auto___13224 + (1));
i__5727__auto___13224 = G__13225;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__13218){
var map__13219 = p__13218;
var map__13219__$1 = cljs.core.__destructure_map.call(null,map__13219);
var opts = map__13219__$1;
var statearr_13220_13226 = state;
(statearr_13220_13226[(1)] = cont_block);


var temp__5823__auto__ = cljs.core.async.do_alts.call(null,(function (val){
var statearr_13221_13227 = state;
(statearr_13221_13227[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state);
}),ports,opts);
if(cljs.core.truth_(temp__5823__auto__)){
var cb = temp__5823__auto__;
var statearr_13222_13228 = state;
(statearr_13222_13228[(2)] = cljs.core.deref.call(null,cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq13214){
var G__13215 = cljs.core.first.call(null,seq13214);
var seq13214__$1 = cljs.core.next.call(null,seq13214);
var G__13216 = cljs.core.first.call(null,seq13214__$1);
var seq13214__$2 = cljs.core.next.call(null,seq13214__$1);
var G__13217 = cljs.core.first.call(null,seq13214__$2);
var seq13214__$3 = cljs.core.next.call(null,seq13214__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__13215,G__13216,G__13217,seq13214__$3);
}));

/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.call(null,cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.call(null,solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.call(null,new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.call(null);
var changed = (function (){
return cljs.core.async.put_BANG_.call(null,change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv.call(null,(function (ret,c,v){
if(cljs.core.truth_(attr.call(null,v))){
return cljs.core.conj.call(null,ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref.call(null,cs);
var mode = cljs.core.deref.call(null,solo_mode);
var solos = pick.call(null,new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick.call(null,new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick.call(null,new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.call(null,((((cljs.core._EQ_.call(null,mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_.call(null,solos))))))?cljs.core.vec.call(null,solos):cljs.core.vec.call(null,cljs.core.remove.call(null,pauses,cljs.core.keys.call(null,chs)))),change)], null);
});
var m = (function (){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async13229 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13229 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta13230){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta13230 = meta13230;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13231,meta13230__$1){
var self__ = this;
var _13231__$1 = this;
return (new cljs.core.async.t_cljs$core$async13229(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta13230__$1));
}));

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13231){
var self__ = this;
var _13231__$1 = this;
return self__.meta13230;
}));

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.call(null,self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return self__.changed.call(null);
}));

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.call(null,self__.cs,cljs.core.dissoc,ch);

return self__.changed.call(null);
}));

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_.call(null,self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return self__.changed.call(null);
}));

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.call(null,self__.cs,cljs.core.partial.call(null,cljs.core.merge_with,cljs.core.merge),state_map);

return self__.changed.call(null);
}));

(cljs.core.async.t_cljs$core$async13229.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_(self__.solo_modes.call(null,mode))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_.call(null,self__.solo_mode,mode);

return self__.changed.call(null);
}));

(cljs.core.async.t_cljs$core$async13229.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta13230","meta13230",1532436611,null)], null);
}));

(cljs.core.async.t_cljs$core$async13229.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13229.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13229");

(cljs.core.async.t_cljs$core$async13229.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async13229");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13229.
 */
cljs.core.async.__GT_t_cljs$core$async13229 = (function cljs$core$async$mix_$___GT_t_cljs$core$async13229(change__$1,solo_mode__$1,pick__$1,cs__$1,calc_state__$1,out__$1,changed__$1,solo_modes__$1,attrs__$1,meta13230){
return (new cljs.core.async.t_cljs$core$async13229(change__$1,solo_mode__$1,pick__$1,cs__$1,calc_state__$1,out__$1,changed__$1,solo_modes__$1,attrs__$1,meta13230));
});

}

return (new cljs.core.async.t_cljs$core$async13229(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
})()
;
var c__12327__auto___13343 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13299){
var state_val_13300 = (state_13299[(1)]);
if((state_val_13300 === (7))){
var inst_13259 = (state_13299[(2)]);
var state_13299__$1 = state_13299;
if(cljs.core.truth_(inst_13259)){
var statearr_13301_13344 = state_13299__$1;
(statearr_13301_13344[(1)] = (8));

} else {
var statearr_13302_13345 = state_13299__$1;
(statearr_13302_13345[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (20))){
var inst_13252 = (state_13299[(7)]);
var state_13299__$1 = state_13299;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13299__$1,(23),out,inst_13252);
} else {
if((state_val_13300 === (1))){
var inst_13235 = calc_state.call(null);
var inst_13236 = cljs.core.__destructure_map.call(null,inst_13235);
var inst_13237 = cljs.core.get.call(null,inst_13236,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_13238 = cljs.core.get.call(null,inst_13236,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_13239 = cljs.core.get.call(null,inst_13236,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_13240 = inst_13235;
var state_13299__$1 = (function (){var statearr_13303 = state_13299;
(statearr_13303[(8)] = inst_13239);

(statearr_13303[(9)] = inst_13237);

(statearr_13303[(10)] = inst_13238);

(statearr_13303[(11)] = inst_13240);

return statearr_13303;
})();
var statearr_13304_13346 = state_13299__$1;
(statearr_13304_13346[(2)] = null);

(statearr_13304_13346[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (24))){
var inst_13243 = (state_13299[(12)]);
var inst_13240 = inst_13243;
var state_13299__$1 = (function (){var statearr_13305 = state_13299;
(statearr_13305[(11)] = inst_13240);

return statearr_13305;
})();
var statearr_13306_13347 = state_13299__$1;
(statearr_13306_13347[(2)] = null);

(statearr_13306_13347[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (4))){
var inst_13252 = (state_13299[(7)]);
var inst_13254 = (state_13299[(13)]);
var inst_13251 = (state_13299[(2)]);
var inst_13252__$1 = cljs.core.nth.call(null,inst_13251,(0),null);
var inst_13253 = cljs.core.nth.call(null,inst_13251,(1),null);
var inst_13254__$1 = (inst_13252__$1 == null);
var state_13299__$1 = (function (){var statearr_13307 = state_13299;
(statearr_13307[(7)] = inst_13252__$1);

(statearr_13307[(14)] = inst_13253);

(statearr_13307[(13)] = inst_13254__$1);

return statearr_13307;
})();
if(cljs.core.truth_(inst_13254__$1)){
var statearr_13308_13348 = state_13299__$1;
(statearr_13308_13348[(1)] = (5));

} else {
var statearr_13309_13349 = state_13299__$1;
(statearr_13309_13349[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (15))){
var inst_13244 = (state_13299[(15)]);
var inst_13273 = (state_13299[(16)]);
var inst_13273__$1 = cljs.core.empty_QMARK_.call(null,inst_13244);
var state_13299__$1 = (function (){var statearr_13310 = state_13299;
(statearr_13310[(16)] = inst_13273__$1);

return statearr_13310;
})();
if(inst_13273__$1){
var statearr_13311_13350 = state_13299__$1;
(statearr_13311_13350[(1)] = (17));

} else {
var statearr_13312_13351 = state_13299__$1;
(statearr_13312_13351[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (21))){
var inst_13243 = (state_13299[(12)]);
var inst_13240 = inst_13243;
var state_13299__$1 = (function (){var statearr_13313 = state_13299;
(statearr_13313[(11)] = inst_13240);

return statearr_13313;
})();
var statearr_13314_13352 = state_13299__$1;
(statearr_13314_13352[(2)] = null);

(statearr_13314_13352[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (13))){
var inst_13266 = (state_13299[(2)]);
var inst_13267 = calc_state.call(null);
var inst_13240 = inst_13267;
var state_13299__$1 = (function (){var statearr_13315 = state_13299;
(statearr_13315[(17)] = inst_13266);

(statearr_13315[(11)] = inst_13240);

return statearr_13315;
})();
var statearr_13316_13353 = state_13299__$1;
(statearr_13316_13353[(2)] = null);

(statearr_13316_13353[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (22))){
var inst_13293 = (state_13299[(2)]);
var state_13299__$1 = state_13299;
var statearr_13317_13354 = state_13299__$1;
(statearr_13317_13354[(2)] = inst_13293);

(statearr_13317_13354[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (6))){
var inst_13253 = (state_13299[(14)]);
var inst_13257 = cljs.core._EQ_.call(null,inst_13253,change);
var state_13299__$1 = state_13299;
var statearr_13318_13355 = state_13299__$1;
(statearr_13318_13355[(2)] = inst_13257);

(statearr_13318_13355[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (25))){
var state_13299__$1 = state_13299;
var statearr_13319_13356 = state_13299__$1;
(statearr_13319_13356[(2)] = null);

(statearr_13319_13356[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (17))){
var inst_13253 = (state_13299[(14)]);
var inst_13245 = (state_13299[(18)]);
var inst_13275 = inst_13245.call(null,inst_13253);
var inst_13276 = cljs.core.not.call(null,inst_13275);
var state_13299__$1 = state_13299;
var statearr_13320_13357 = state_13299__$1;
(statearr_13320_13357[(2)] = inst_13276);

(statearr_13320_13357[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (3))){
var inst_13297 = (state_13299[(2)]);
var state_13299__$1 = state_13299;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13299__$1,inst_13297);
} else {
if((state_val_13300 === (12))){
var state_13299__$1 = state_13299;
var statearr_13321_13358 = state_13299__$1;
(statearr_13321_13358[(2)] = null);

(statearr_13321_13358[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (2))){
var inst_13240 = (state_13299[(11)]);
var inst_13243 = (state_13299[(12)]);
var inst_13243__$1 = cljs.core.__destructure_map.call(null,inst_13240);
var inst_13244 = cljs.core.get.call(null,inst_13243__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_13245 = cljs.core.get.call(null,inst_13243__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_13246 = cljs.core.get.call(null,inst_13243__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_13299__$1 = (function (){var statearr_13322 = state_13299;
(statearr_13322[(15)] = inst_13244);

(statearr_13322[(18)] = inst_13245);

(statearr_13322[(12)] = inst_13243__$1);

return statearr_13322;
})();
return cljs.core.async.ioc_alts_BANG_.call(null,state_13299__$1,(4),inst_13246);
} else {
if((state_val_13300 === (23))){
var inst_13284 = (state_13299[(2)]);
var state_13299__$1 = state_13299;
if(cljs.core.truth_(inst_13284)){
var statearr_13323_13359 = state_13299__$1;
(statearr_13323_13359[(1)] = (24));

} else {
var statearr_13324_13360 = state_13299__$1;
(statearr_13324_13360[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (19))){
var inst_13279 = (state_13299[(2)]);
var state_13299__$1 = state_13299;
var statearr_13325_13361 = state_13299__$1;
(statearr_13325_13361[(2)] = inst_13279);

(statearr_13325_13361[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (11))){
var inst_13253 = (state_13299[(14)]);
var inst_13263 = cljs.core.swap_BANG_.call(null,cs,cljs.core.dissoc,inst_13253);
var state_13299__$1 = state_13299;
var statearr_13326_13362 = state_13299__$1;
(statearr_13326_13362[(2)] = inst_13263);

(statearr_13326_13362[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (9))){
var inst_13270 = (state_13299[(19)]);
var inst_13244 = (state_13299[(15)]);
var inst_13253 = (state_13299[(14)]);
var inst_13270__$1 = inst_13244.call(null,inst_13253);
var state_13299__$1 = (function (){var statearr_13327 = state_13299;
(statearr_13327[(19)] = inst_13270__$1);

return statearr_13327;
})();
if(cljs.core.truth_(inst_13270__$1)){
var statearr_13328_13363 = state_13299__$1;
(statearr_13328_13363[(1)] = (14));

} else {
var statearr_13329_13364 = state_13299__$1;
(statearr_13329_13364[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (5))){
var inst_13254 = (state_13299[(13)]);
var state_13299__$1 = state_13299;
var statearr_13330_13365 = state_13299__$1;
(statearr_13330_13365[(2)] = inst_13254);

(statearr_13330_13365[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (14))){
var inst_13270 = (state_13299[(19)]);
var state_13299__$1 = state_13299;
var statearr_13331_13366 = state_13299__$1;
(statearr_13331_13366[(2)] = inst_13270);

(statearr_13331_13366[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (26))){
var inst_13289 = (state_13299[(2)]);
var state_13299__$1 = state_13299;
var statearr_13332_13367 = state_13299__$1;
(statearr_13332_13367[(2)] = inst_13289);

(statearr_13332_13367[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (16))){
var inst_13281 = (state_13299[(2)]);
var state_13299__$1 = state_13299;
if(cljs.core.truth_(inst_13281)){
var statearr_13333_13368 = state_13299__$1;
(statearr_13333_13368[(1)] = (20));

} else {
var statearr_13334_13369 = state_13299__$1;
(statearr_13334_13369[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (10))){
var inst_13295 = (state_13299[(2)]);
var state_13299__$1 = state_13299;
var statearr_13335_13370 = state_13299__$1;
(statearr_13335_13370[(2)] = inst_13295);

(statearr_13335_13370[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (18))){
var inst_13273 = (state_13299[(16)]);
var state_13299__$1 = state_13299;
var statearr_13336_13371 = state_13299__$1;
(statearr_13336_13371[(2)] = inst_13273);

(statearr_13336_13371[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13300 === (8))){
var inst_13252 = (state_13299[(7)]);
var inst_13261 = (inst_13252 == null);
var state_13299__$1 = state_13299;
if(cljs.core.truth_(inst_13261)){
var statearr_13337_13372 = state_13299__$1;
(statearr_13337_13372[(1)] = (11));

} else {
var statearr_13338_13373 = state_13299__$1;
(statearr_13338_13373[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__12231__auto__ = null;
var cljs$core$async$mix_$_state_machine__12231__auto____0 = (function (){
var statearr_13339 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13339[(0)] = cljs$core$async$mix_$_state_machine__12231__auto__);

(statearr_13339[(1)] = (1));

return statearr_13339;
});
var cljs$core$async$mix_$_state_machine__12231__auto____1 = (function (state_13299){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13299);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e13340){if((e13340 instanceof Object)){
var ex__12234__auto__ = e13340;
var statearr_13341_13374 = state_13299;
(statearr_13341_13374[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13299);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e13340;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13375 = state_13299;
state_13299 = G__13375;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__12231__auto__ = function(state_13299){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__12231__auto____1.call(this,state_13299);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__12231__auto____0;
cljs$core$async$mix_$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__12231__auto____1;
return cljs$core$async$mix_$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_13342 = f__12328__auto__.call(null);
(statearr_13342[(6)] = c__12327__auto___13343);

return statearr_13342;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_.call(null,mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_.call(null,mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_.call(null,mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_.call(null,mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_.call(null,mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_13378 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,p,v,ch,close_QMARK_);
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,p,v,ch,close_QMARK_);
} else {
throw cljs.core.missing_protocol.call(null,"Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_13378.call(null,p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_13379 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,p,v,ch);
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,p,v,ch);
} else {
throw cljs.core.missing_protocol.call(null,"Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_13379.call(null,p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_13380 = (function() {
var G__13381 = null;
var G__13381__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,p);
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,p);
} else {
throw cljs.core.missing_protocol.call(null,"Pub.unsub-all*",p);
}
}
});
var G__13381__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return m__5351__auto__.call(null,p,v);
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return m__5349__auto__.call(null,p,v);
} else {
throw cljs.core.missing_protocol.call(null,"Pub.unsub-all*",p);
}
}
});
G__13381 = function(p,v){
switch(arguments.length){
case 1:
return G__13381__1.call(this,p);
case 2:
return G__13381__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__13381.cljs$core$IFn$_invoke$arity$1 = G__13381__1;
G__13381.cljs$core$IFn$_invoke$arity$2 = G__13381__2;
return G__13381;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__13377 = arguments.length;
switch (G__13377) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_13380.call(null,p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_13380.call(null,p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__13385 = arguments.length;
switch (G__13385) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.call(null,ch,topic_fn,cljs.core.constantly.call(null,null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.call(null,cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.call(null,cljs.core.deref.call(null,mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.call(null,cljs.core.swap_BANG_.call(null,mults,(function (p1__13383_SHARP_){
if(cljs.core.truth_(p1__13383_SHARP_.call(null,topic))){
return p1__13383_SHARP_;
} else {
return cljs.core.assoc.call(null,p1__13383_SHARP_,topic,cljs.core.async.mult.call(null,cljs.core.async.chan.call(null,buf_fn.call(null,topic))));
}
})),topic);
}
});
var p = (function (){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async13386 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13386 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta13387){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta13387 = meta13387;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13388,meta13387__$1){
var self__ = this;
var _13388__$1 = this;
return (new cljs.core.async.t_cljs$core$async13386(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta13387__$1));
}));

(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13388){
var self__ = this;
var _13388__$1 = this;
return self__.meta13387;
}));

(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = self__.ensure_mult.call(null,topic);
return cljs.core.async.tap.call(null,m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5823__auto__ = cljs.core.get.call(null,cljs.core.deref.call(null,self__.mults),topic);
if(cljs.core.truth_(temp__5823__auto__)){
var m = temp__5823__auto__;
return cljs.core.async.untap.call(null,m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_.call(null,self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async13386.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.call(null,self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async13386.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta13387","meta13387",1159851873,null)], null);
}));

(cljs.core.async.t_cljs$core$async13386.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13386.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13386");

(cljs.core.async.t_cljs$core$async13386.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async13386");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13386.
 */
cljs.core.async.__GT_t_cljs$core$async13386 = (function cljs$core$async$__GT_t_cljs$core$async13386(ch__$1,topic_fn__$1,buf_fn__$1,mults__$1,ensure_mult__$1,meta13387){
return (new cljs.core.async.t_cljs$core$async13386(ch__$1,topic_fn__$1,buf_fn__$1,mults__$1,ensure_mult__$1,meta13387));
});

}

return (new cljs.core.async.t_cljs$core$async13386(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
})()
;
var c__12327__auto___13506 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13460){
var state_val_13461 = (state_13460[(1)]);
if((state_val_13461 === (7))){
var inst_13456 = (state_13460[(2)]);
var state_13460__$1 = state_13460;
var statearr_13462_13507 = state_13460__$1;
(statearr_13462_13507[(2)] = inst_13456);

(statearr_13462_13507[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (20))){
var state_13460__$1 = state_13460;
var statearr_13463_13508 = state_13460__$1;
(statearr_13463_13508[(2)] = null);

(statearr_13463_13508[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (1))){
var state_13460__$1 = state_13460;
var statearr_13464_13509 = state_13460__$1;
(statearr_13464_13509[(2)] = null);

(statearr_13464_13509[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (24))){
var inst_13439 = (state_13460[(7)]);
var inst_13448 = cljs.core.swap_BANG_.call(null,mults,cljs.core.dissoc,inst_13439);
var state_13460__$1 = state_13460;
var statearr_13465_13510 = state_13460__$1;
(statearr_13465_13510[(2)] = inst_13448);

(statearr_13465_13510[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (4))){
var inst_13391 = (state_13460[(8)]);
var inst_13391__$1 = (state_13460[(2)]);
var inst_13392 = (inst_13391__$1 == null);
var state_13460__$1 = (function (){var statearr_13466 = state_13460;
(statearr_13466[(8)] = inst_13391__$1);

return statearr_13466;
})();
if(cljs.core.truth_(inst_13392)){
var statearr_13467_13511 = state_13460__$1;
(statearr_13467_13511[(1)] = (5));

} else {
var statearr_13468_13512 = state_13460__$1;
(statearr_13468_13512[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (15))){
var inst_13433 = (state_13460[(2)]);
var state_13460__$1 = state_13460;
var statearr_13469_13513 = state_13460__$1;
(statearr_13469_13513[(2)] = inst_13433);

(statearr_13469_13513[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (21))){
var inst_13453 = (state_13460[(2)]);
var state_13460__$1 = (function (){var statearr_13470 = state_13460;
(statearr_13470[(9)] = inst_13453);

return statearr_13470;
})();
var statearr_13471_13514 = state_13460__$1;
(statearr_13471_13514[(2)] = null);

(statearr_13471_13514[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (13))){
var inst_13415 = (state_13460[(10)]);
var inst_13417 = cljs.core.chunked_seq_QMARK_.call(null,inst_13415);
var state_13460__$1 = state_13460;
if(inst_13417){
var statearr_13472_13515 = state_13460__$1;
(statearr_13472_13515[(1)] = (16));

} else {
var statearr_13473_13516 = state_13460__$1;
(statearr_13473_13516[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (22))){
var inst_13445 = (state_13460[(2)]);
var state_13460__$1 = state_13460;
if(cljs.core.truth_(inst_13445)){
var statearr_13474_13517 = state_13460__$1;
(statearr_13474_13517[(1)] = (23));

} else {
var statearr_13475_13518 = state_13460__$1;
(statearr_13475_13518[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (6))){
var inst_13391 = (state_13460[(8)]);
var inst_13441 = (state_13460[(11)]);
var inst_13439 = (state_13460[(7)]);
var inst_13439__$1 = topic_fn.call(null,inst_13391);
var inst_13440 = cljs.core.deref.call(null,mults);
var inst_13441__$1 = cljs.core.get.call(null,inst_13440,inst_13439__$1);
var state_13460__$1 = (function (){var statearr_13476 = state_13460;
(statearr_13476[(11)] = inst_13441__$1);

(statearr_13476[(7)] = inst_13439__$1);

return statearr_13476;
})();
if(cljs.core.truth_(inst_13441__$1)){
var statearr_13477_13519 = state_13460__$1;
(statearr_13477_13519[(1)] = (19));

} else {
var statearr_13478_13520 = state_13460__$1;
(statearr_13478_13520[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (25))){
var inst_13450 = (state_13460[(2)]);
var state_13460__$1 = state_13460;
var statearr_13479_13521 = state_13460__$1;
(statearr_13479_13521[(2)] = inst_13450);

(statearr_13479_13521[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (17))){
var inst_13415 = (state_13460[(10)]);
var inst_13424 = cljs.core.first.call(null,inst_13415);
var inst_13425 = cljs.core.async.muxch_STAR_.call(null,inst_13424);
var inst_13426 = cljs.core.async.close_BANG_.call(null,inst_13425);
var inst_13427 = cljs.core.next.call(null,inst_13415);
var inst_13401 = inst_13427;
var inst_13402 = null;
var inst_13403 = (0);
var inst_13404 = (0);
var state_13460__$1 = (function (){var statearr_13480 = state_13460;
(statearr_13480[(12)] = inst_13402);

(statearr_13480[(13)] = inst_13403);

(statearr_13480[(14)] = inst_13401);

(statearr_13480[(15)] = inst_13404);

(statearr_13480[(16)] = inst_13426);

return statearr_13480;
})();
var statearr_13481_13522 = state_13460__$1;
(statearr_13481_13522[(2)] = null);

(statearr_13481_13522[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (3))){
var inst_13458 = (state_13460[(2)]);
var state_13460__$1 = state_13460;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13460__$1,inst_13458);
} else {
if((state_val_13461 === (12))){
var inst_13435 = (state_13460[(2)]);
var state_13460__$1 = state_13460;
var statearr_13482_13523 = state_13460__$1;
(statearr_13482_13523[(2)] = inst_13435);

(statearr_13482_13523[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (2))){
var state_13460__$1 = state_13460;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_13460__$1,(4),ch);
} else {
if((state_val_13461 === (23))){
var state_13460__$1 = state_13460;
var statearr_13483_13524 = state_13460__$1;
(statearr_13483_13524[(2)] = null);

(statearr_13483_13524[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (19))){
var inst_13391 = (state_13460[(8)]);
var inst_13441 = (state_13460[(11)]);
var inst_13443 = cljs.core.async.muxch_STAR_.call(null,inst_13441);
var state_13460__$1 = state_13460;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13460__$1,(22),inst_13443,inst_13391);
} else {
if((state_val_13461 === (11))){
var inst_13415 = (state_13460[(10)]);
var inst_13401 = (state_13460[(14)]);
var inst_13415__$1 = cljs.core.seq.call(null,inst_13401);
var state_13460__$1 = (function (){var statearr_13484 = state_13460;
(statearr_13484[(10)] = inst_13415__$1);

return statearr_13484;
})();
if(inst_13415__$1){
var statearr_13485_13525 = state_13460__$1;
(statearr_13485_13525[(1)] = (13));

} else {
var statearr_13486_13526 = state_13460__$1;
(statearr_13486_13526[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (9))){
var inst_13437 = (state_13460[(2)]);
var state_13460__$1 = state_13460;
var statearr_13487_13527 = state_13460__$1;
(statearr_13487_13527[(2)] = inst_13437);

(statearr_13487_13527[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (5))){
var inst_13398 = cljs.core.deref.call(null,mults);
var inst_13399 = cljs.core.vals.call(null,inst_13398);
var inst_13400 = cljs.core.seq.call(null,inst_13399);
var inst_13401 = inst_13400;
var inst_13402 = null;
var inst_13403 = (0);
var inst_13404 = (0);
var state_13460__$1 = (function (){var statearr_13488 = state_13460;
(statearr_13488[(12)] = inst_13402);

(statearr_13488[(13)] = inst_13403);

(statearr_13488[(14)] = inst_13401);

(statearr_13488[(15)] = inst_13404);

return statearr_13488;
})();
var statearr_13489_13528 = state_13460__$1;
(statearr_13489_13528[(2)] = null);

(statearr_13489_13528[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (14))){
var state_13460__$1 = state_13460;
var statearr_13493_13529 = state_13460__$1;
(statearr_13493_13529[(2)] = null);

(statearr_13493_13529[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (16))){
var inst_13415 = (state_13460[(10)]);
var inst_13419 = cljs.core.chunk_first.call(null,inst_13415);
var inst_13420 = cljs.core.chunk_rest.call(null,inst_13415);
var inst_13421 = cljs.core.count.call(null,inst_13419);
var inst_13401 = inst_13420;
var inst_13402 = inst_13419;
var inst_13403 = inst_13421;
var inst_13404 = (0);
var state_13460__$1 = (function (){var statearr_13494 = state_13460;
(statearr_13494[(12)] = inst_13402);

(statearr_13494[(13)] = inst_13403);

(statearr_13494[(14)] = inst_13401);

(statearr_13494[(15)] = inst_13404);

return statearr_13494;
})();
var statearr_13495_13530 = state_13460__$1;
(statearr_13495_13530[(2)] = null);

(statearr_13495_13530[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (10))){
var inst_13402 = (state_13460[(12)]);
var inst_13403 = (state_13460[(13)]);
var inst_13401 = (state_13460[(14)]);
var inst_13404 = (state_13460[(15)]);
var inst_13409 = cljs.core._nth.call(null,inst_13402,inst_13404);
var inst_13410 = cljs.core.async.muxch_STAR_.call(null,inst_13409);
var inst_13411 = cljs.core.async.close_BANG_.call(null,inst_13410);
var inst_13412 = (inst_13404 + (1));
var tmp13490 = inst_13402;
var tmp13491 = inst_13403;
var tmp13492 = inst_13401;
var inst_13401__$1 = tmp13492;
var inst_13402__$1 = tmp13490;
var inst_13403__$1 = tmp13491;
var inst_13404__$1 = inst_13412;
var state_13460__$1 = (function (){var statearr_13496 = state_13460;
(statearr_13496[(12)] = inst_13402__$1);

(statearr_13496[(17)] = inst_13411);

(statearr_13496[(13)] = inst_13403__$1);

(statearr_13496[(14)] = inst_13401__$1);

(statearr_13496[(15)] = inst_13404__$1);

return statearr_13496;
})();
var statearr_13497_13531 = state_13460__$1;
(statearr_13497_13531[(2)] = null);

(statearr_13497_13531[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (18))){
var inst_13430 = (state_13460[(2)]);
var state_13460__$1 = state_13460;
var statearr_13498_13532 = state_13460__$1;
(statearr_13498_13532[(2)] = inst_13430);

(statearr_13498_13532[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13461 === (8))){
var inst_13403 = (state_13460[(13)]);
var inst_13404 = (state_13460[(15)]);
var inst_13406 = (inst_13404 < inst_13403);
var inst_13407 = inst_13406;
var state_13460__$1 = state_13460;
if(cljs.core.truth_(inst_13407)){
var statearr_13499_13533 = state_13460__$1;
(statearr_13499_13533[(1)] = (10));

} else {
var statearr_13500_13534 = state_13460__$1;
(statearr_13500_13534[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_13501 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13501[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_13501[(1)] = (1));

return statearr_13501;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_13460){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13460);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e13502){if((e13502 instanceof Object)){
var ex__12234__auto__ = e13502;
var statearr_13503_13535 = state_13460;
(statearr_13503_13535[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13460);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e13502;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13536 = state_13460;
state_13460 = G__13536;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_13460){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_13460);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_13504 = f__12328__auto__.call(null);
(statearr_13504[(6)] = c__12327__auto___13506);

return statearr_13504;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__13538 = arguments.length;
switch (G__13538) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.call(null,p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_.call(null,p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_.call(null,p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__13541 = arguments.length;
switch (G__13541) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_.call(null,p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_.call(null,p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__13544 = arguments.length;
switch (G__13544) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.call(null,f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec.call(null,chs);
var out = cljs.core.async.chan.call(null,buf_or_n);
var cnt = cljs.core.count.call(null,chs__$1);
var rets = cljs.core.object_array.call(null,cnt);
var dchan = cljs.core.async.chan.call(null,(1));
var dctr = cljs.core.atom.call(null,null);
var done = cljs.core.mapv.call(null,(function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.call(null,dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.call(null,dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.call(null,cnt));
var c__12327__auto___13611 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13583){
var state_val_13584 = (state_13583[(1)]);
if((state_val_13584 === (7))){
var state_13583__$1 = state_13583;
var statearr_13585_13612 = state_13583__$1;
(statearr_13585_13612[(2)] = null);

(statearr_13585_13612[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (1))){
var state_13583__$1 = state_13583;
var statearr_13586_13613 = state_13583__$1;
(statearr_13586_13613[(2)] = null);

(statearr_13586_13613[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (4))){
var inst_13547 = (state_13583[(7)]);
var inst_13549 = (inst_13547 < cnt);
var state_13583__$1 = state_13583;
if(cljs.core.truth_(inst_13549)){
var statearr_13587_13614 = state_13583__$1;
(statearr_13587_13614[(1)] = (6));

} else {
var statearr_13588_13615 = state_13583__$1;
(statearr_13588_13615[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (15))){
var inst_13579 = (state_13583[(2)]);
var state_13583__$1 = state_13583;
var statearr_13589_13616 = state_13583__$1;
(statearr_13589_13616[(2)] = inst_13579);

(statearr_13589_13616[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (13))){
var inst_13572 = cljs.core.async.close_BANG_.call(null,out);
var state_13583__$1 = state_13583;
var statearr_13590_13617 = state_13583__$1;
(statearr_13590_13617[(2)] = inst_13572);

(statearr_13590_13617[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (6))){
var state_13583__$1 = state_13583;
var statearr_13591_13618 = state_13583__$1;
(statearr_13591_13618[(2)] = null);

(statearr_13591_13618[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (3))){
var inst_13581 = (state_13583[(2)]);
var state_13583__$1 = state_13583;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13583__$1,inst_13581);
} else {
if((state_val_13584 === (12))){
var inst_13569 = (state_13583[(8)]);
var inst_13569__$1 = (state_13583[(2)]);
var inst_13570 = cljs.core.some.call(null,cljs.core.nil_QMARK_,inst_13569__$1);
var state_13583__$1 = (function (){var statearr_13592 = state_13583;
(statearr_13592[(8)] = inst_13569__$1);

return statearr_13592;
})();
if(cljs.core.truth_(inst_13570)){
var statearr_13593_13619 = state_13583__$1;
(statearr_13593_13619[(1)] = (13));

} else {
var statearr_13594_13620 = state_13583__$1;
(statearr_13594_13620[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (2))){
var inst_13546 = cljs.core.reset_BANG_.call(null,dctr,cnt);
var inst_13547 = (0);
var state_13583__$1 = (function (){var statearr_13595 = state_13583;
(statearr_13595[(9)] = inst_13546);

(statearr_13595[(7)] = inst_13547);

return statearr_13595;
})();
var statearr_13596_13621 = state_13583__$1;
(statearr_13596_13621[(2)] = null);

(statearr_13596_13621[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (11))){
var inst_13547 = (state_13583[(7)]);
var _ = cljs.core.async.impl.ioc_helpers.add_exception_frame.call(null,state_13583,(10),Object,null,(9));
var inst_13556 = chs__$1.call(null,inst_13547);
var inst_13557 = done.call(null,inst_13547);
var inst_13558 = cljs.core.async.take_BANG_.call(null,inst_13556,inst_13557);
var state_13583__$1 = state_13583;
var statearr_13597_13622 = state_13583__$1;
(statearr_13597_13622[(2)] = inst_13558);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13583__$1);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (9))){
var inst_13547 = (state_13583[(7)]);
var inst_13560 = (state_13583[(2)]);
var inst_13561 = (inst_13547 + (1));
var inst_13547__$1 = inst_13561;
var state_13583__$1 = (function (){var statearr_13598 = state_13583;
(statearr_13598[(7)] = inst_13547__$1);

(statearr_13598[(10)] = inst_13560);

return statearr_13598;
})();
var statearr_13599_13623 = state_13583__$1;
(statearr_13599_13623[(2)] = null);

(statearr_13599_13623[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (5))){
var inst_13567 = (state_13583[(2)]);
var state_13583__$1 = (function (){var statearr_13600 = state_13583;
(statearr_13600[(11)] = inst_13567);

return statearr_13600;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_13583__$1,(12),dchan);
} else {
if((state_val_13584 === (14))){
var inst_13569 = (state_13583[(8)]);
var inst_13574 = cljs.core.apply.call(null,f,inst_13569);
var state_13583__$1 = state_13583;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13583__$1,(16),out,inst_13574);
} else {
if((state_val_13584 === (16))){
var inst_13576 = (state_13583[(2)]);
var state_13583__$1 = (function (){var statearr_13601 = state_13583;
(statearr_13601[(12)] = inst_13576);

return statearr_13601;
})();
var statearr_13602_13624 = state_13583__$1;
(statearr_13602_13624[(2)] = null);

(statearr_13602_13624[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (10))){
var inst_13551 = (state_13583[(2)]);
var inst_13552 = cljs.core.swap_BANG_.call(null,dctr,cljs.core.dec);
var state_13583__$1 = (function (){var statearr_13603 = state_13583;
(statearr_13603[(13)] = inst_13551);

return statearr_13603;
})();
var statearr_13604_13625 = state_13583__$1;
(statearr_13604_13625[(2)] = inst_13552);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13583__$1);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13584 === (8))){
var inst_13565 = (state_13583[(2)]);
var state_13583__$1 = state_13583;
var statearr_13605_13626 = state_13583__$1;
(statearr_13605_13626[(2)] = inst_13565);

(statearr_13605_13626[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_13606 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13606[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_13606[(1)] = (1));

return statearr_13606;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_13583){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13583);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e13607){if((e13607 instanceof Object)){
var ex__12234__auto__ = e13607;
var statearr_13608_13627 = state_13583;
(statearr_13608_13627[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13583);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e13607;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13628 = state_13583;
state_13583 = G__13628;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_13583){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_13583);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_13609 = f__12328__auto__.call(null);
(statearr_13609[(6)] = c__12327__auto___13611);

return statearr_13609;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__13631 = arguments.length;
switch (G__13631) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.call(null,chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.call(null,buf_or_n);
var c__12327__auto___13685 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13663){
var state_val_13664 = (state_13663[(1)]);
if((state_val_13664 === (7))){
var inst_13642 = (state_13663[(7)]);
var inst_13643 = (state_13663[(8)]);
var inst_13642__$1 = (state_13663[(2)]);
var inst_13643__$1 = cljs.core.nth.call(null,inst_13642__$1,(0),null);
var inst_13644 = cljs.core.nth.call(null,inst_13642__$1,(1),null);
var inst_13645 = (inst_13643__$1 == null);
var state_13663__$1 = (function (){var statearr_13665 = state_13663;
(statearr_13665[(7)] = inst_13642__$1);

(statearr_13665[(9)] = inst_13644);

(statearr_13665[(8)] = inst_13643__$1);

return statearr_13665;
})();
if(cljs.core.truth_(inst_13645)){
var statearr_13666_13686 = state_13663__$1;
(statearr_13666_13686[(1)] = (8));

} else {
var statearr_13667_13687 = state_13663__$1;
(statearr_13667_13687[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13664 === (1))){
var inst_13632 = cljs.core.vec.call(null,chs);
var inst_13633 = inst_13632;
var state_13663__$1 = (function (){var statearr_13668 = state_13663;
(statearr_13668[(10)] = inst_13633);

return statearr_13668;
})();
var statearr_13669_13688 = state_13663__$1;
(statearr_13669_13688[(2)] = null);

(statearr_13669_13688[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13664 === (4))){
var inst_13633 = (state_13663[(10)]);
var state_13663__$1 = state_13663;
return cljs.core.async.ioc_alts_BANG_.call(null,state_13663__$1,(7),inst_13633);
} else {
if((state_val_13664 === (6))){
var inst_13659 = (state_13663[(2)]);
var state_13663__$1 = state_13663;
var statearr_13670_13689 = state_13663__$1;
(statearr_13670_13689[(2)] = inst_13659);

(statearr_13670_13689[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13664 === (3))){
var inst_13661 = (state_13663[(2)]);
var state_13663__$1 = state_13663;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13663__$1,inst_13661);
} else {
if((state_val_13664 === (2))){
var inst_13633 = (state_13663[(10)]);
var inst_13635 = cljs.core.count.call(null,inst_13633);
var inst_13636 = (inst_13635 > (0));
var state_13663__$1 = state_13663;
if(cljs.core.truth_(inst_13636)){
var statearr_13672_13690 = state_13663__$1;
(statearr_13672_13690[(1)] = (4));

} else {
var statearr_13673_13691 = state_13663__$1;
(statearr_13673_13691[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13664 === (11))){
var inst_13633 = (state_13663[(10)]);
var inst_13652 = (state_13663[(2)]);
var tmp13671 = inst_13633;
var inst_13633__$1 = tmp13671;
var state_13663__$1 = (function (){var statearr_13674 = state_13663;
(statearr_13674[(10)] = inst_13633__$1);

(statearr_13674[(11)] = inst_13652);

return statearr_13674;
})();
var statearr_13675_13692 = state_13663__$1;
(statearr_13675_13692[(2)] = null);

(statearr_13675_13692[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13664 === (9))){
var inst_13643 = (state_13663[(8)]);
var state_13663__$1 = state_13663;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13663__$1,(11),out,inst_13643);
} else {
if((state_val_13664 === (5))){
var inst_13657 = cljs.core.async.close_BANG_.call(null,out);
var state_13663__$1 = state_13663;
var statearr_13676_13693 = state_13663__$1;
(statearr_13676_13693[(2)] = inst_13657);

(statearr_13676_13693[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13664 === (10))){
var inst_13655 = (state_13663[(2)]);
var state_13663__$1 = state_13663;
var statearr_13677_13694 = state_13663__$1;
(statearr_13677_13694[(2)] = inst_13655);

(statearr_13677_13694[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13664 === (8))){
var inst_13633 = (state_13663[(10)]);
var inst_13642 = (state_13663[(7)]);
var inst_13644 = (state_13663[(9)]);
var inst_13643 = (state_13663[(8)]);
var inst_13647 = (function (){var cs = inst_13633;
var vec__13638 = inst_13642;
var v = inst_13643;
var c = inst_13644;
return (function (p1__13629_SHARP_){
return cljs.core.not_EQ_.call(null,c,p1__13629_SHARP_);
});
})();
var inst_13648 = cljs.core.filterv.call(null,inst_13647,inst_13633);
var inst_13633__$1 = inst_13648;
var state_13663__$1 = (function (){var statearr_13678 = state_13663;
(statearr_13678[(10)] = inst_13633__$1);

return statearr_13678;
})();
var statearr_13679_13695 = state_13663__$1;
(statearr_13679_13695[(2)] = null);

(statearr_13679_13695[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_13680 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13680[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_13680[(1)] = (1));

return statearr_13680;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_13663){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13663);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e13681){if((e13681 instanceof Object)){
var ex__12234__auto__ = e13681;
var statearr_13682_13696 = state_13663;
(statearr_13682_13696[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13663);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e13681;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13697 = state_13663;
state_13663 = G__13697;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_13663){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_13663);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_13683 = f__12328__auto__.call(null);
(statearr_13683[(6)] = c__12327__auto___13685);

return statearr_13683;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce.call(null,cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__13699 = arguments.length;
switch (G__13699) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.call(null,n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.call(null,buf_or_n);
var c__12327__auto___13744 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13723){
var state_val_13724 = (state_13723[(1)]);
if((state_val_13724 === (7))){
var inst_13705 = (state_13723[(7)]);
var inst_13705__$1 = (state_13723[(2)]);
var inst_13706 = (inst_13705__$1 == null);
var inst_13707 = cljs.core.not.call(null,inst_13706);
var state_13723__$1 = (function (){var statearr_13725 = state_13723;
(statearr_13725[(7)] = inst_13705__$1);

return statearr_13725;
})();
if(inst_13707){
var statearr_13726_13745 = state_13723__$1;
(statearr_13726_13745[(1)] = (8));

} else {
var statearr_13727_13746 = state_13723__$1;
(statearr_13727_13746[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13724 === (1))){
var inst_13700 = (0);
var state_13723__$1 = (function (){var statearr_13728 = state_13723;
(statearr_13728[(8)] = inst_13700);

return statearr_13728;
})();
var statearr_13729_13747 = state_13723__$1;
(statearr_13729_13747[(2)] = null);

(statearr_13729_13747[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13724 === (4))){
var state_13723__$1 = state_13723;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_13723__$1,(7),ch);
} else {
if((state_val_13724 === (6))){
var inst_13718 = (state_13723[(2)]);
var state_13723__$1 = state_13723;
var statearr_13730_13748 = state_13723__$1;
(statearr_13730_13748[(2)] = inst_13718);

(statearr_13730_13748[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13724 === (3))){
var inst_13720 = (state_13723[(2)]);
var inst_13721 = cljs.core.async.close_BANG_.call(null,out);
var state_13723__$1 = (function (){var statearr_13731 = state_13723;
(statearr_13731[(9)] = inst_13720);

return statearr_13731;
})();
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13723__$1,inst_13721);
} else {
if((state_val_13724 === (2))){
var inst_13700 = (state_13723[(8)]);
var inst_13702 = (inst_13700 < n);
var state_13723__$1 = state_13723;
if(cljs.core.truth_(inst_13702)){
var statearr_13732_13749 = state_13723__$1;
(statearr_13732_13749[(1)] = (4));

} else {
var statearr_13733_13750 = state_13723__$1;
(statearr_13733_13750[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13724 === (11))){
var inst_13700 = (state_13723[(8)]);
var inst_13710 = (state_13723[(2)]);
var inst_13711 = (inst_13700 + (1));
var inst_13700__$1 = inst_13711;
var state_13723__$1 = (function (){var statearr_13734 = state_13723;
(statearr_13734[(8)] = inst_13700__$1);

(statearr_13734[(10)] = inst_13710);

return statearr_13734;
})();
var statearr_13735_13751 = state_13723__$1;
(statearr_13735_13751[(2)] = null);

(statearr_13735_13751[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13724 === (9))){
var state_13723__$1 = state_13723;
var statearr_13736_13752 = state_13723__$1;
(statearr_13736_13752[(2)] = null);

(statearr_13736_13752[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13724 === (5))){
var state_13723__$1 = state_13723;
var statearr_13737_13753 = state_13723__$1;
(statearr_13737_13753[(2)] = null);

(statearr_13737_13753[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13724 === (10))){
var inst_13715 = (state_13723[(2)]);
var state_13723__$1 = state_13723;
var statearr_13738_13754 = state_13723__$1;
(statearr_13738_13754[(2)] = inst_13715);

(statearr_13738_13754[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13724 === (8))){
var inst_13705 = (state_13723[(7)]);
var state_13723__$1 = state_13723;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13723__$1,(11),out,inst_13705);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_13739 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_13739[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_13739[(1)] = (1));

return statearr_13739;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_13723){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13723);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e13740){if((e13740 instanceof Object)){
var ex__12234__auto__ = e13740;
var statearr_13741_13755 = state_13723;
(statearr_13741_13755[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13723);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e13740;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13756 = state_13723;
state_13723 = G__13756;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_13723){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_13723);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_13742 = f__12328__auto__.call(null);
(statearr_13742[(6)] = c__12327__auto___13744);

return statearr_13742;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async13758 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13758 = (function (f,ch,meta13759){
this.f = f;
this.ch = ch;
this.meta13759 = meta13759;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13760,meta13759__$1){
var self__ = this;
var _13760__$1 = this;
return (new cljs.core.async.t_cljs$core$async13758(self__.f,self__.ch,meta13759__$1));
}));

(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13760){
var self__ = this;
var _13760__$1 = this;
return self__.meta13759;
}));

(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_.call(null,self__.ch);
}));

(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_.call(null,self__.ch);
}));

(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_.call(null,self__.ch,(function (){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async13761 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13761 = (function (f,ch,meta13759,_,fn1,meta13762){
this.f = f;
this.ch = ch;
this.meta13759 = meta13759;
this._ = _;
this.fn1 = fn1;
this.meta13762 = meta13762;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13761.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13763,meta13762__$1){
var self__ = this;
var _13763__$1 = this;
return (new cljs.core.async.t_cljs$core$async13761(self__.f,self__.ch,self__.meta13759,self__._,self__.fn1,meta13762__$1));
}));

(cljs.core.async.t_cljs$core$async13761.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13763){
var self__ = this;
var _13763__$1 = this;
return self__.meta13762;
}));

(cljs.core.async.t_cljs$core$async13761.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13761.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_.call(null,self__.fn1);
}));

(cljs.core.async.t_cljs$core$async13761.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async13761.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit.call(null,self__.fn1);
return (function (p1__13757_SHARP_){
return f1.call(null,(((p1__13757_SHARP_ == null))?null:self__.f.call(null,p1__13757_SHARP_)));
});
}));

(cljs.core.async.t_cljs$core$async13761.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta13759","meta13759",-334239849,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async13758","cljs.core.async/t_cljs$core$async13758",207595427,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta13762","meta13762",-1958242800,null)], null);
}));

(cljs.core.async.t_cljs$core$async13761.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13761.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13761");

(cljs.core.async.t_cljs$core$async13761.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async13761");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13761.
 */
cljs.core.async.__GT_t_cljs$core$async13761 = (function cljs$core$async$map_LT__$___GT_t_cljs$core$async13761(f__$1,ch__$1,meta13759__$1,___$2,fn1__$1,meta13762){
return (new cljs.core.async.t_cljs$core$async13761(f__$1,ch__$1,meta13759__$1,___$2,fn1__$1,meta13762));
});

}

return (new cljs.core.async.t_cljs$core$async13761(self__.f,self__.ch,self__.meta13759,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY));
})()
);
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref.call(null,ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box.call(null,self__.f.call(null,cljs.core.deref.call(null,ret)));
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13758.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_.call(null,self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async13758.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta13759","meta13759",-334239849,null)], null);
}));

(cljs.core.async.t_cljs$core$async13758.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13758.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13758");

(cljs.core.async.t_cljs$core$async13758.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async13758");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13758.
 */
cljs.core.async.__GT_t_cljs$core$async13758 = (function cljs$core$async$map_LT__$___GT_t_cljs$core$async13758(f__$1,ch__$1,meta13759){
return (new cljs.core.async.t_cljs$core$async13758(f__$1,ch__$1,meta13759));
});

}

return (new cljs.core.async.t_cljs$core$async13758(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async13764 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13764 = (function (f,ch,meta13765){
this.f = f;
this.ch = ch;
this.meta13765 = meta13765;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13764.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13766,meta13765__$1){
var self__ = this;
var _13766__$1 = this;
return (new cljs.core.async.t_cljs$core$async13764(self__.f,self__.ch,meta13765__$1));
}));

(cljs.core.async.t_cljs$core$async13764.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13766){
var self__ = this;
var _13766__$1 = this;
return self__.meta13765;
}));

(cljs.core.async.t_cljs$core$async13764.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13764.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_.call(null,self__.ch);
}));

(cljs.core.async.t_cljs$core$async13764.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13764.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_.call(null,self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async13764.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13764.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_.call(null,self__.ch,self__.f.call(null,val),fn1);
}));

(cljs.core.async.t_cljs$core$async13764.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta13765","meta13765",1743661766,null)], null);
}));

(cljs.core.async.t_cljs$core$async13764.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13764.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13764");

(cljs.core.async.t_cljs$core$async13764.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async13764");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13764.
 */
cljs.core.async.__GT_t_cljs$core$async13764 = (function cljs$core$async$map_GT__$___GT_t_cljs$core$async13764(f__$1,ch__$1,meta13765){
return (new cljs.core.async.t_cljs$core$async13764(f__$1,ch__$1,meta13765));
});

}

return (new cljs.core.async.t_cljs$core$async13764(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
if((typeof cljs !== 'undefined') && (typeof cljs.core !== 'undefined') && (typeof cljs.core.async !== 'undefined') && (typeof cljs.core.async.t_cljs$core$async13767 !== 'undefined')){
} else {

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async13767 = (function (p,ch,meta13768){
this.p = p;
this.ch = ch;
this.meta13768 = meta13768;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_13769,meta13768__$1){
var self__ = this;
var _13769__$1 = this;
return (new cljs.core.async.t_cljs$core$async13767(self__.p,self__.ch,meta13768__$1));
}));

(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_13769){
var self__ = this;
var _13769__$1 = this;
return self__.meta13768;
}));

(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_.call(null,self__.ch);
}));

(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_.call(null,self__.ch);
}));

(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_.call(null,self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async13767.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_(self__.p.call(null,val))){
return cljs.core.async.impl.protocols.put_BANG_.call(null,self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box.call(null,cljs.core.not.call(null,cljs.core.async.impl.protocols.closed_QMARK_.call(null,self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async13767.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta13768","meta13768",-1112751229,null)], null);
}));

(cljs.core.async.t_cljs$core$async13767.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async13767.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async13767");

(cljs.core.async.t_cljs$core$async13767.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write.call(null,writer__5288__auto__,"cljs.core.async/t_cljs$core$async13767");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async13767.
 */
cljs.core.async.__GT_t_cljs$core$async13767 = (function cljs$core$async$filter_GT__$___GT_t_cljs$core$async13767(p__$1,ch__$1,meta13768){
return (new cljs.core.async.t_cljs$core$async13767(p__$1,ch__$1,meta13768));
});

}

return (new cljs.core.async.t_cljs$core$async13767(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_.call(null,cljs.core.complement.call(null,p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__13771 = arguments.length;
switch (G__13771) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.call(null,p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.call(null,buf_or_n);
var c__12327__auto___13811 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13792){
var state_val_13793 = (state_13792[(1)]);
if((state_val_13793 === (7))){
var inst_13788 = (state_13792[(2)]);
var state_13792__$1 = state_13792;
var statearr_13794_13812 = state_13792__$1;
(statearr_13794_13812[(2)] = inst_13788);

(statearr_13794_13812[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13793 === (1))){
var state_13792__$1 = state_13792;
var statearr_13795_13813 = state_13792__$1;
(statearr_13795_13813[(2)] = null);

(statearr_13795_13813[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13793 === (4))){
var inst_13774 = (state_13792[(7)]);
var inst_13774__$1 = (state_13792[(2)]);
var inst_13775 = (inst_13774__$1 == null);
var state_13792__$1 = (function (){var statearr_13796 = state_13792;
(statearr_13796[(7)] = inst_13774__$1);

return statearr_13796;
})();
if(cljs.core.truth_(inst_13775)){
var statearr_13797_13814 = state_13792__$1;
(statearr_13797_13814[(1)] = (5));

} else {
var statearr_13798_13815 = state_13792__$1;
(statearr_13798_13815[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13793 === (6))){
var inst_13774 = (state_13792[(7)]);
var inst_13779 = p.call(null,inst_13774);
var state_13792__$1 = state_13792;
if(cljs.core.truth_(inst_13779)){
var statearr_13799_13816 = state_13792__$1;
(statearr_13799_13816[(1)] = (8));

} else {
var statearr_13800_13817 = state_13792__$1;
(statearr_13800_13817[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13793 === (3))){
var inst_13790 = (state_13792[(2)]);
var state_13792__$1 = state_13792;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13792__$1,inst_13790);
} else {
if((state_val_13793 === (2))){
var state_13792__$1 = state_13792;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_13792__$1,(4),ch);
} else {
if((state_val_13793 === (11))){
var inst_13782 = (state_13792[(2)]);
var state_13792__$1 = state_13792;
var statearr_13801_13818 = state_13792__$1;
(statearr_13801_13818[(2)] = inst_13782);

(statearr_13801_13818[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13793 === (9))){
var state_13792__$1 = state_13792;
var statearr_13802_13819 = state_13792__$1;
(statearr_13802_13819[(2)] = null);

(statearr_13802_13819[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13793 === (5))){
var inst_13777 = cljs.core.async.close_BANG_.call(null,out);
var state_13792__$1 = state_13792;
var statearr_13803_13820 = state_13792__$1;
(statearr_13803_13820[(2)] = inst_13777);

(statearr_13803_13820[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13793 === (10))){
var inst_13785 = (state_13792[(2)]);
var state_13792__$1 = (function (){var statearr_13804 = state_13792;
(statearr_13804[(8)] = inst_13785);

return statearr_13804;
})();
var statearr_13805_13821 = state_13792__$1;
(statearr_13805_13821[(2)] = null);

(statearr_13805_13821[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13793 === (8))){
var inst_13774 = (state_13792[(7)]);
var state_13792__$1 = state_13792;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13792__$1,(11),out,inst_13774);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_13806 = [null,null,null,null,null,null,null,null,null];
(statearr_13806[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_13806[(1)] = (1));

return statearr_13806;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_13792){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13792);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e13807){if((e13807 instanceof Object)){
var ex__12234__auto__ = e13807;
var statearr_13808_13822 = state_13792;
(statearr_13808_13822[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13792);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e13807;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13823 = state_13792;
state_13792 = G__13823;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_13792){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_13792);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_13809 = f__12328__auto__.call(null);
(statearr_13809[(6)] = c__12327__auto___13811);

return statearr_13809;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__13825 = arguments.length;
switch (G__13825) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.call(null,p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.call(null,cljs.core.complement.call(null,p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__12327__auto__ = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13888){
var state_val_13889 = (state_13888[(1)]);
if((state_val_13889 === (7))){
var inst_13884 = (state_13888[(2)]);
var state_13888__$1 = state_13888;
var statearr_13890_13928 = state_13888__$1;
(statearr_13890_13928[(2)] = inst_13884);

(statearr_13890_13928[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (20))){
var inst_13854 = (state_13888[(7)]);
var inst_13865 = (state_13888[(2)]);
var inst_13866 = cljs.core.next.call(null,inst_13854);
var inst_13840 = inst_13866;
var inst_13841 = null;
var inst_13842 = (0);
var inst_13843 = (0);
var state_13888__$1 = (function (){var statearr_13891 = state_13888;
(statearr_13891[(8)] = inst_13841);

(statearr_13891[(9)] = inst_13865);

(statearr_13891[(10)] = inst_13840);

(statearr_13891[(11)] = inst_13843);

(statearr_13891[(12)] = inst_13842);

return statearr_13891;
})();
var statearr_13892_13929 = state_13888__$1;
(statearr_13892_13929[(2)] = null);

(statearr_13892_13929[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (1))){
var state_13888__$1 = state_13888;
var statearr_13893_13930 = state_13888__$1;
(statearr_13893_13930[(2)] = null);

(statearr_13893_13930[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (4))){
var inst_13829 = (state_13888[(13)]);
var inst_13829__$1 = (state_13888[(2)]);
var inst_13830 = (inst_13829__$1 == null);
var state_13888__$1 = (function (){var statearr_13894 = state_13888;
(statearr_13894[(13)] = inst_13829__$1);

return statearr_13894;
})();
if(cljs.core.truth_(inst_13830)){
var statearr_13895_13931 = state_13888__$1;
(statearr_13895_13931[(1)] = (5));

} else {
var statearr_13896_13932 = state_13888__$1;
(statearr_13896_13932[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (15))){
var state_13888__$1 = state_13888;
var statearr_13900_13933 = state_13888__$1;
(statearr_13900_13933[(2)] = null);

(statearr_13900_13933[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (21))){
var state_13888__$1 = state_13888;
var statearr_13901_13934 = state_13888__$1;
(statearr_13901_13934[(2)] = null);

(statearr_13901_13934[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (13))){
var inst_13841 = (state_13888[(8)]);
var inst_13840 = (state_13888[(10)]);
var inst_13843 = (state_13888[(11)]);
var inst_13842 = (state_13888[(12)]);
var inst_13850 = (state_13888[(2)]);
var inst_13851 = (inst_13843 + (1));
var tmp13897 = inst_13841;
var tmp13898 = inst_13840;
var tmp13899 = inst_13842;
var inst_13840__$1 = tmp13898;
var inst_13841__$1 = tmp13897;
var inst_13842__$1 = tmp13899;
var inst_13843__$1 = inst_13851;
var state_13888__$1 = (function (){var statearr_13902 = state_13888;
(statearr_13902[(14)] = inst_13850);

(statearr_13902[(8)] = inst_13841__$1);

(statearr_13902[(10)] = inst_13840__$1);

(statearr_13902[(11)] = inst_13843__$1);

(statearr_13902[(12)] = inst_13842__$1);

return statearr_13902;
})();
var statearr_13903_13935 = state_13888__$1;
(statearr_13903_13935[(2)] = null);

(statearr_13903_13935[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (22))){
var state_13888__$1 = state_13888;
var statearr_13904_13936 = state_13888__$1;
(statearr_13904_13936[(2)] = null);

(statearr_13904_13936[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (6))){
var inst_13829 = (state_13888[(13)]);
var inst_13838 = f.call(null,inst_13829);
var inst_13839 = cljs.core.seq.call(null,inst_13838);
var inst_13840 = inst_13839;
var inst_13841 = null;
var inst_13842 = (0);
var inst_13843 = (0);
var state_13888__$1 = (function (){var statearr_13905 = state_13888;
(statearr_13905[(8)] = inst_13841);

(statearr_13905[(10)] = inst_13840);

(statearr_13905[(11)] = inst_13843);

(statearr_13905[(12)] = inst_13842);

return statearr_13905;
})();
var statearr_13906_13937 = state_13888__$1;
(statearr_13906_13937[(2)] = null);

(statearr_13906_13937[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (17))){
var inst_13854 = (state_13888[(7)]);
var inst_13858 = cljs.core.chunk_first.call(null,inst_13854);
var inst_13859 = cljs.core.chunk_rest.call(null,inst_13854);
var inst_13860 = cljs.core.count.call(null,inst_13858);
var inst_13840 = inst_13859;
var inst_13841 = inst_13858;
var inst_13842 = inst_13860;
var inst_13843 = (0);
var state_13888__$1 = (function (){var statearr_13907 = state_13888;
(statearr_13907[(8)] = inst_13841);

(statearr_13907[(10)] = inst_13840);

(statearr_13907[(11)] = inst_13843);

(statearr_13907[(12)] = inst_13842);

return statearr_13907;
})();
var statearr_13908_13938 = state_13888__$1;
(statearr_13908_13938[(2)] = null);

(statearr_13908_13938[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (3))){
var inst_13886 = (state_13888[(2)]);
var state_13888__$1 = state_13888;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13888__$1,inst_13886);
} else {
if((state_val_13889 === (12))){
var inst_13874 = (state_13888[(2)]);
var state_13888__$1 = state_13888;
var statearr_13909_13939 = state_13888__$1;
(statearr_13909_13939[(2)] = inst_13874);

(statearr_13909_13939[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (2))){
var state_13888__$1 = state_13888;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_13888__$1,(4),in$);
} else {
if((state_val_13889 === (23))){
var inst_13882 = (state_13888[(2)]);
var state_13888__$1 = state_13888;
var statearr_13910_13940 = state_13888__$1;
(statearr_13910_13940[(2)] = inst_13882);

(statearr_13910_13940[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (19))){
var inst_13869 = (state_13888[(2)]);
var state_13888__$1 = state_13888;
var statearr_13911_13941 = state_13888__$1;
(statearr_13911_13941[(2)] = inst_13869);

(statearr_13911_13941[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (11))){
var inst_13840 = (state_13888[(10)]);
var inst_13854 = (state_13888[(7)]);
var inst_13854__$1 = cljs.core.seq.call(null,inst_13840);
var state_13888__$1 = (function (){var statearr_13912 = state_13888;
(statearr_13912[(7)] = inst_13854__$1);

return statearr_13912;
})();
if(inst_13854__$1){
var statearr_13913_13942 = state_13888__$1;
(statearr_13913_13942[(1)] = (14));

} else {
var statearr_13914_13943 = state_13888__$1;
(statearr_13914_13943[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (9))){
var inst_13876 = (state_13888[(2)]);
var inst_13877 = cljs.core.async.impl.protocols.closed_QMARK_.call(null,out);
var state_13888__$1 = (function (){var statearr_13915 = state_13888;
(statearr_13915[(15)] = inst_13876);

return statearr_13915;
})();
if(cljs.core.truth_(inst_13877)){
var statearr_13916_13944 = state_13888__$1;
(statearr_13916_13944[(1)] = (21));

} else {
var statearr_13917_13945 = state_13888__$1;
(statearr_13917_13945[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (5))){
var inst_13832 = cljs.core.async.close_BANG_.call(null,out);
var state_13888__$1 = state_13888;
var statearr_13918_13946 = state_13888__$1;
(statearr_13918_13946[(2)] = inst_13832);

(statearr_13918_13946[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (14))){
var inst_13854 = (state_13888[(7)]);
var inst_13856 = cljs.core.chunked_seq_QMARK_.call(null,inst_13854);
var state_13888__$1 = state_13888;
if(inst_13856){
var statearr_13919_13947 = state_13888__$1;
(statearr_13919_13947[(1)] = (17));

} else {
var statearr_13920_13948 = state_13888__$1;
(statearr_13920_13948[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (16))){
var inst_13872 = (state_13888[(2)]);
var state_13888__$1 = state_13888;
var statearr_13921_13949 = state_13888__$1;
(statearr_13921_13949[(2)] = inst_13872);

(statearr_13921_13949[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13889 === (10))){
var inst_13841 = (state_13888[(8)]);
var inst_13843 = (state_13888[(11)]);
var inst_13848 = cljs.core._nth.call(null,inst_13841,inst_13843);
var state_13888__$1 = state_13888;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13888__$1,(13),out,inst_13848);
} else {
if((state_val_13889 === (18))){
var inst_13854 = (state_13888[(7)]);
var inst_13863 = cljs.core.first.call(null,inst_13854);
var state_13888__$1 = state_13888;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13888__$1,(20),out,inst_13863);
} else {
if((state_val_13889 === (8))){
var inst_13843 = (state_13888[(11)]);
var inst_13842 = (state_13888[(12)]);
var inst_13845 = (inst_13843 < inst_13842);
var inst_13846 = inst_13845;
var state_13888__$1 = state_13888;
if(cljs.core.truth_(inst_13846)){
var statearr_13922_13950 = state_13888__$1;
(statearr_13922_13950[(1)] = (10));

} else {
var statearr_13923_13951 = state_13888__$1;
(statearr_13923_13951[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__12231__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__12231__auto____0 = (function (){
var statearr_13924 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_13924[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__12231__auto__);

(statearr_13924[(1)] = (1));

return statearr_13924;
});
var cljs$core$async$mapcat_STAR__$_state_machine__12231__auto____1 = (function (state_13888){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13888);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e13925){if((e13925 instanceof Object)){
var ex__12234__auto__ = e13925;
var statearr_13926_13952 = state_13888;
(statearr_13926_13952[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13888);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e13925;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__13953 = state_13888;
state_13888 = G__13953;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__12231__auto__ = function(state_13888){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__12231__auto____1.call(this,state_13888);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__12231__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__12231__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_13927 = f__12328__auto__.call(null);
(statearr_13927[(6)] = c__12327__auto__);

return statearr_13927;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));

return c__12327__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__13955 = arguments.length;
switch (G__13955) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.call(null,f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.call(null,buf_or_n);
cljs.core.async.mapcat_STAR_.call(null,f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__13958 = arguments.length;
switch (G__13958) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.call(null,f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.call(null,buf_or_n);
cljs.core.async.mapcat_STAR_.call(null,f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__13961 = arguments.length;
switch (G__13961) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.call(null,ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.call(null,buf_or_n);
var c__12327__auto___14008 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_13985){
var state_val_13986 = (state_13985[(1)]);
if((state_val_13986 === (7))){
var inst_13980 = (state_13985[(2)]);
var state_13985__$1 = state_13985;
var statearr_13987_14009 = state_13985__$1;
(statearr_13987_14009[(2)] = inst_13980);

(statearr_13987_14009[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13986 === (1))){
var inst_13962 = null;
var state_13985__$1 = (function (){var statearr_13988 = state_13985;
(statearr_13988[(7)] = inst_13962);

return statearr_13988;
})();
var statearr_13989_14010 = state_13985__$1;
(statearr_13989_14010[(2)] = null);

(statearr_13989_14010[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13986 === (4))){
var inst_13965 = (state_13985[(8)]);
var inst_13965__$1 = (state_13985[(2)]);
var inst_13966 = (inst_13965__$1 == null);
var inst_13967 = cljs.core.not.call(null,inst_13966);
var state_13985__$1 = (function (){var statearr_13990 = state_13985;
(statearr_13990[(8)] = inst_13965__$1);

return statearr_13990;
})();
if(inst_13967){
var statearr_13991_14011 = state_13985__$1;
(statearr_13991_14011[(1)] = (5));

} else {
var statearr_13992_14012 = state_13985__$1;
(statearr_13992_14012[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13986 === (6))){
var state_13985__$1 = state_13985;
var statearr_13993_14013 = state_13985__$1;
(statearr_13993_14013[(2)] = null);

(statearr_13993_14013[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13986 === (3))){
var inst_13982 = (state_13985[(2)]);
var inst_13983 = cljs.core.async.close_BANG_.call(null,out);
var state_13985__$1 = (function (){var statearr_13994 = state_13985;
(statearr_13994[(9)] = inst_13982);

return statearr_13994;
})();
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_13985__$1,inst_13983);
} else {
if((state_val_13986 === (2))){
var state_13985__$1 = state_13985;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_13985__$1,(4),ch);
} else {
if((state_val_13986 === (11))){
var inst_13965 = (state_13985[(8)]);
var inst_13974 = (state_13985[(2)]);
var inst_13962 = inst_13965;
var state_13985__$1 = (function (){var statearr_13995 = state_13985;
(statearr_13995[(10)] = inst_13974);

(statearr_13995[(7)] = inst_13962);

return statearr_13995;
})();
var statearr_13996_14014 = state_13985__$1;
(statearr_13996_14014[(2)] = null);

(statearr_13996_14014[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13986 === (9))){
var inst_13965 = (state_13985[(8)]);
var state_13985__$1 = state_13985;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_13985__$1,(11),out,inst_13965);
} else {
if((state_val_13986 === (5))){
var inst_13965 = (state_13985[(8)]);
var inst_13962 = (state_13985[(7)]);
var inst_13969 = cljs.core._EQ_.call(null,inst_13965,inst_13962);
var state_13985__$1 = state_13985;
if(inst_13969){
var statearr_13998_14015 = state_13985__$1;
(statearr_13998_14015[(1)] = (8));

} else {
var statearr_13999_14016 = state_13985__$1;
(statearr_13999_14016[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13986 === (10))){
var inst_13977 = (state_13985[(2)]);
var state_13985__$1 = state_13985;
var statearr_14000_14017 = state_13985__$1;
(statearr_14000_14017[(2)] = inst_13977);

(statearr_14000_14017[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_13986 === (8))){
var inst_13962 = (state_13985[(7)]);
var tmp13997 = inst_13962;
var inst_13962__$1 = tmp13997;
var state_13985__$1 = (function (){var statearr_14001 = state_13985;
(statearr_14001[(7)] = inst_13962__$1);

return statearr_14001;
})();
var statearr_14002_14018 = state_13985__$1;
(statearr_14002_14018[(2)] = null);

(statearr_14002_14018[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_14003 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_14003[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_14003[(1)] = (1));

return statearr_14003;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_13985){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_13985);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e14004){if((e14004 instanceof Object)){
var ex__12234__auto__ = e14004;
var statearr_14005_14019 = state_13985;
(statearr_14005_14019[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_13985);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e14004;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14020 = state_13985;
state_13985 = G__14020;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_13985){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_13985);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_14006 = f__12328__auto__.call(null);
(statearr_14006[(6)] = c__12327__auto___14008);

return statearr_14006;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__14022 = arguments.length;
switch (G__14022) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.call(null,n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.call(null,buf_or_n);
var c__12327__auto___14088 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_14060){
var state_val_14061 = (state_14060[(1)]);
if((state_val_14061 === (7))){
var inst_14056 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
var statearr_14062_14089 = state_14060__$1;
(statearr_14062_14089[(2)] = inst_14056);

(statearr_14062_14089[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (1))){
var inst_14023 = (new Array(n));
var inst_14024 = inst_14023;
var inst_14025 = (0);
var state_14060__$1 = (function (){var statearr_14063 = state_14060;
(statearr_14063[(7)] = inst_14024);

(statearr_14063[(8)] = inst_14025);

return statearr_14063;
})();
var statearr_14064_14090 = state_14060__$1;
(statearr_14064_14090[(2)] = null);

(statearr_14064_14090[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (4))){
var inst_14028 = (state_14060[(9)]);
var inst_14028__$1 = (state_14060[(2)]);
var inst_14029 = (inst_14028__$1 == null);
var inst_14030 = cljs.core.not.call(null,inst_14029);
var state_14060__$1 = (function (){var statearr_14065 = state_14060;
(statearr_14065[(9)] = inst_14028__$1);

return statearr_14065;
})();
if(inst_14030){
var statearr_14066_14091 = state_14060__$1;
(statearr_14066_14091[(1)] = (5));

} else {
var statearr_14067_14092 = state_14060__$1;
(statearr_14067_14092[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (15))){
var inst_14050 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
var statearr_14068_14093 = state_14060__$1;
(statearr_14068_14093[(2)] = inst_14050);

(statearr_14068_14093[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (13))){
var state_14060__$1 = state_14060;
var statearr_14069_14094 = state_14060__$1;
(statearr_14069_14094[(2)] = null);

(statearr_14069_14094[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (6))){
var inst_14025 = (state_14060[(8)]);
var inst_14046 = (inst_14025 > (0));
var state_14060__$1 = state_14060;
if(cljs.core.truth_(inst_14046)){
var statearr_14070_14095 = state_14060__$1;
(statearr_14070_14095[(1)] = (12));

} else {
var statearr_14071_14096 = state_14060__$1;
(statearr_14071_14096[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (3))){
var inst_14058 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_14060__$1,inst_14058);
} else {
if((state_val_14061 === (12))){
var inst_14024 = (state_14060[(7)]);
var inst_14048 = cljs.core.vec.call(null,inst_14024);
var state_14060__$1 = state_14060;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_14060__$1,(15),out,inst_14048);
} else {
if((state_val_14061 === (2))){
var state_14060__$1 = state_14060;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_14060__$1,(4),ch);
} else {
if((state_val_14061 === (11))){
var inst_14040 = (state_14060[(2)]);
var inst_14041 = (new Array(n));
var inst_14024 = inst_14041;
var inst_14025 = (0);
var state_14060__$1 = (function (){var statearr_14072 = state_14060;
(statearr_14072[(10)] = inst_14040);

(statearr_14072[(7)] = inst_14024);

(statearr_14072[(8)] = inst_14025);

return statearr_14072;
})();
var statearr_14073_14097 = state_14060__$1;
(statearr_14073_14097[(2)] = null);

(statearr_14073_14097[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (9))){
var inst_14024 = (state_14060[(7)]);
var inst_14038 = cljs.core.vec.call(null,inst_14024);
var state_14060__$1 = state_14060;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_14060__$1,(11),out,inst_14038);
} else {
if((state_val_14061 === (5))){
var inst_14028 = (state_14060[(9)]);
var inst_14024 = (state_14060[(7)]);
var inst_14025 = (state_14060[(8)]);
var inst_14033 = (state_14060[(11)]);
var inst_14032 = (inst_14024[inst_14025] = inst_14028);
var inst_14033__$1 = (inst_14025 + (1));
var inst_14034 = (inst_14033__$1 < n);
var state_14060__$1 = (function (){var statearr_14074 = state_14060;
(statearr_14074[(12)] = inst_14032);

(statearr_14074[(11)] = inst_14033__$1);

return statearr_14074;
})();
if(cljs.core.truth_(inst_14034)){
var statearr_14075_14098 = state_14060__$1;
(statearr_14075_14098[(1)] = (8));

} else {
var statearr_14076_14099 = state_14060__$1;
(statearr_14076_14099[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (14))){
var inst_14053 = (state_14060[(2)]);
var inst_14054 = cljs.core.async.close_BANG_.call(null,out);
var state_14060__$1 = (function (){var statearr_14078 = state_14060;
(statearr_14078[(13)] = inst_14053);

return statearr_14078;
})();
var statearr_14079_14100 = state_14060__$1;
(statearr_14079_14100[(2)] = inst_14054);

(statearr_14079_14100[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (10))){
var inst_14044 = (state_14060[(2)]);
var state_14060__$1 = state_14060;
var statearr_14080_14101 = state_14060__$1;
(statearr_14080_14101[(2)] = inst_14044);

(statearr_14080_14101[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14061 === (8))){
var inst_14024 = (state_14060[(7)]);
var inst_14033 = (state_14060[(11)]);
var tmp14077 = inst_14024;
var inst_14024__$1 = tmp14077;
var inst_14025 = inst_14033;
var state_14060__$1 = (function (){var statearr_14081 = state_14060;
(statearr_14081[(7)] = inst_14024__$1);

(statearr_14081[(8)] = inst_14025);

return statearr_14081;
})();
var statearr_14082_14102 = state_14060__$1;
(statearr_14082_14102[(2)] = null);

(statearr_14082_14102[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_14083 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14083[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_14083[(1)] = (1));

return statearr_14083;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_14060){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_14060);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e14084){if((e14084 instanceof Object)){
var ex__12234__auto__ = e14084;
var statearr_14085_14103 = state_14060;
(statearr_14085_14103[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_14060);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e14084;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14104 = state_14060;
state_14060 = G__14104;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_14060){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_14060);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_14086 = f__12328__auto__.call(null);
(statearr_14086[(6)] = c__12327__auto___14088);

return statearr_14086;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__14106 = arguments.length;
switch (G__14106) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.call(null,f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.call(null,buf_or_n);
var c__12327__auto___14183 = cljs.core.async.chan.call(null,(1));
cljs.core.async.impl.dispatch.run.call(null,(function (){
var f__12328__auto__ = (function (){var switch__12230__auto__ = (function (state_14151){
var state_val_14152 = (state_14151[(1)]);
if((state_val_14152 === (7))){
var inst_14147 = (state_14151[(2)]);
var state_14151__$1 = state_14151;
var statearr_14153_14184 = state_14151__$1;
(statearr_14153_14184[(2)] = inst_14147);

(statearr_14153_14184[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (1))){
var inst_14107 = [];
var inst_14108 = inst_14107;
var inst_14109 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_14151__$1 = (function (){var statearr_14154 = state_14151;
(statearr_14154[(7)] = inst_14109);

(statearr_14154[(8)] = inst_14108);

return statearr_14154;
})();
var statearr_14155_14185 = state_14151__$1;
(statearr_14155_14185[(2)] = null);

(statearr_14155_14185[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (4))){
var inst_14112 = (state_14151[(9)]);
var inst_14112__$1 = (state_14151[(2)]);
var inst_14113 = (inst_14112__$1 == null);
var inst_14114 = cljs.core.not.call(null,inst_14113);
var state_14151__$1 = (function (){var statearr_14156 = state_14151;
(statearr_14156[(9)] = inst_14112__$1);

return statearr_14156;
})();
if(inst_14114){
var statearr_14157_14186 = state_14151__$1;
(statearr_14157_14186[(1)] = (5));

} else {
var statearr_14158_14187 = state_14151__$1;
(statearr_14158_14187[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (15))){
var inst_14108 = (state_14151[(8)]);
var inst_14139 = cljs.core.vec.call(null,inst_14108);
var state_14151__$1 = state_14151;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_14151__$1,(18),out,inst_14139);
} else {
if((state_val_14152 === (13))){
var inst_14134 = (state_14151[(2)]);
var state_14151__$1 = state_14151;
var statearr_14159_14188 = state_14151__$1;
(statearr_14159_14188[(2)] = inst_14134);

(statearr_14159_14188[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (6))){
var inst_14108 = (state_14151[(8)]);
var inst_14136 = inst_14108.length;
var inst_14137 = (inst_14136 > (0));
var state_14151__$1 = state_14151;
if(cljs.core.truth_(inst_14137)){
var statearr_14160_14189 = state_14151__$1;
(statearr_14160_14189[(1)] = (15));

} else {
var statearr_14161_14190 = state_14151__$1;
(statearr_14161_14190[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (17))){
var inst_14144 = (state_14151[(2)]);
var inst_14145 = cljs.core.async.close_BANG_.call(null,out);
var state_14151__$1 = (function (){var statearr_14162 = state_14151;
(statearr_14162[(10)] = inst_14144);

return statearr_14162;
})();
var statearr_14163_14191 = state_14151__$1;
(statearr_14163_14191[(2)] = inst_14145);

(statearr_14163_14191[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (3))){
var inst_14149 = (state_14151[(2)]);
var state_14151__$1 = state_14151;
return cljs.core.async.impl.ioc_helpers.return_chan.call(null,state_14151__$1,inst_14149);
} else {
if((state_val_14152 === (12))){
var inst_14108 = (state_14151[(8)]);
var inst_14127 = cljs.core.vec.call(null,inst_14108);
var state_14151__$1 = state_14151;
return cljs.core.async.impl.ioc_helpers.put_BANG_.call(null,state_14151__$1,(14),out,inst_14127);
} else {
if((state_val_14152 === (2))){
var state_14151__$1 = state_14151;
return cljs.core.async.impl.ioc_helpers.take_BANG_.call(null,state_14151__$1,(4),ch);
} else {
if((state_val_14152 === (11))){
var inst_14112 = (state_14151[(9)]);
var inst_14116 = (state_14151[(11)]);
var inst_14108 = (state_14151[(8)]);
var inst_14124 = inst_14108.push(inst_14112);
var tmp14164 = inst_14108;
var inst_14108__$1 = tmp14164;
var inst_14109 = inst_14116;
var state_14151__$1 = (function (){var statearr_14165 = state_14151;
(statearr_14165[(7)] = inst_14109);

(statearr_14165[(12)] = inst_14124);

(statearr_14165[(8)] = inst_14108__$1);

return statearr_14165;
})();
var statearr_14166_14192 = state_14151__$1;
(statearr_14166_14192[(2)] = null);

(statearr_14166_14192[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (9))){
var inst_14109 = (state_14151[(7)]);
var inst_14120 = cljs.core.keyword_identical_QMARK_.call(null,inst_14109,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_14151__$1 = state_14151;
var statearr_14167_14193 = state_14151__$1;
(statearr_14167_14193[(2)] = inst_14120);

(statearr_14167_14193[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (5))){
var inst_14112 = (state_14151[(9)]);
var inst_14109 = (state_14151[(7)]);
var inst_14116 = (state_14151[(11)]);
var inst_14117 = (state_14151[(13)]);
var inst_14116__$1 = f.call(null,inst_14112);
var inst_14117__$1 = cljs.core._EQ_.call(null,inst_14116__$1,inst_14109);
var state_14151__$1 = (function (){var statearr_14168 = state_14151;
(statearr_14168[(11)] = inst_14116__$1);

(statearr_14168[(13)] = inst_14117__$1);

return statearr_14168;
})();
if(inst_14117__$1){
var statearr_14169_14194 = state_14151__$1;
(statearr_14169_14194[(1)] = (8));

} else {
var statearr_14170_14195 = state_14151__$1;
(statearr_14170_14195[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (14))){
var inst_14112 = (state_14151[(9)]);
var inst_14116 = (state_14151[(11)]);
var inst_14129 = (state_14151[(2)]);
var inst_14130 = [];
var inst_14131 = inst_14130.push(inst_14112);
var inst_14108 = inst_14130;
var inst_14109 = inst_14116;
var state_14151__$1 = (function (){var statearr_14171 = state_14151;
(statearr_14171[(14)] = inst_14129);

(statearr_14171[(7)] = inst_14109);

(statearr_14171[(15)] = inst_14131);

(statearr_14171[(8)] = inst_14108);

return statearr_14171;
})();
var statearr_14172_14196 = state_14151__$1;
(statearr_14172_14196[(2)] = null);

(statearr_14172_14196[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (16))){
var state_14151__$1 = state_14151;
var statearr_14173_14197 = state_14151__$1;
(statearr_14173_14197[(2)] = null);

(statearr_14173_14197[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (10))){
var inst_14122 = (state_14151[(2)]);
var state_14151__$1 = state_14151;
if(cljs.core.truth_(inst_14122)){
var statearr_14174_14198 = state_14151__$1;
(statearr_14174_14198[(1)] = (11));

} else {
var statearr_14175_14199 = state_14151__$1;
(statearr_14175_14199[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (18))){
var inst_14141 = (state_14151[(2)]);
var state_14151__$1 = state_14151;
var statearr_14176_14200 = state_14151__$1;
(statearr_14176_14200[(2)] = inst_14141);

(statearr_14176_14200[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14152 === (8))){
var inst_14117 = (state_14151[(13)]);
var state_14151__$1 = state_14151;
var statearr_14177_14201 = state_14151__$1;
(statearr_14177_14201[(2)] = inst_14117);

(statearr_14177_14201[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__12231__auto__ = null;
var cljs$core$async$state_machine__12231__auto____0 = (function (){
var statearr_14178 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_14178[(0)] = cljs$core$async$state_machine__12231__auto__);

(statearr_14178[(1)] = (1));

return statearr_14178;
});
var cljs$core$async$state_machine__12231__auto____1 = (function (state_14151){
while(true){
var ret_value__12232__auto__ = (function (){try{while(true){
var result__12233__auto__ = switch__12230__auto__.call(null,state_14151);
if(cljs.core.keyword_identical_QMARK_.call(null,result__12233__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__12233__auto__;
}
break;
}
}catch (e14179){if((e14179 instanceof Object)){
var ex__12234__auto__ = e14179;
var statearr_14180_14202 = state_14151;
(statearr_14180_14202[(5)] = ex__12234__auto__);


cljs.core.async.impl.ioc_helpers.process_exception.call(null,state_14151);

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
throw e14179;

}
}})();
if(cljs.core.keyword_identical_QMARK_.call(null,ret_value__12232__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__14203 = state_14151;
state_14151 = G__14203;
continue;
} else {
return ret_value__12232__auto__;
}
break;
}
});
cljs$core$async$state_machine__12231__auto__ = function(state_14151){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__12231__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__12231__auto____1.call(this,state_14151);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__12231__auto____0;
cljs$core$async$state_machine__12231__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__12231__auto____1;
return cljs$core$async$state_machine__12231__auto__;
})()
})();
var state__12329__auto__ = (function (){var statearr_14181 = f__12328__auto__.call(null);
(statearr_14181[(6)] = c__12327__auto___14183);

return statearr_14181;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped.call(null,state__12329__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=async.js.map
