(function(Scratch) {
    'use strict';

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("This extension must be run unsandboxed.");
    }

    class ClosestCloneExtension {
        getInfo() {
            return {
                id: 'closestclone',
                name: 'Closest Clone Distance',
                blocks: [
                    {
                        opcode: 'closestCloneDistance',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'closest clone distance of [SPRITE]',
                        arguments: {
                            SPRITE: {
                                type: Scratch.ArgumentType.STRING,
                                menu: 'sprites'
                            }
                        }
                    }
                ],
                menus: {
                    sprites: {
                        acceptReporters: true,
                        items: 'getSpriteMenu'
                    }
                }
            };
        }

        getSpriteMenu() {
            const targets = Scratch.vm.runtime.targets;
            return targets
                .filter(t => !t.isStage)
                .map(t => t.getName());
        }

        closestCloneDistance(args, util) {
            const spriteName = args.SPRITE;
            const runtime = Scratch.vm.runtime;

            const sourceTarget = util.target;
            const spriteTarget = runtime.targets.find(t =>
                t.getName() === spriteName && !t.isStage
            );

            if (!spriteTarget) return 0;

            let closest = Infinity;

            for (const target of runtime.targets) {
                if (
                    target.sprite === spriteTarget.sprite &&
                    target.isOriginal === false
                ) {
                    const dx = target.x - sourceTarget.x;
                    const dy = target.y - sourceTarget.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < closest) {
                        closest = dist;
                    }
                }
            }

            return closest === Infinity ? 0 : closest;
        }
    }

    Scratch.extensions.register(new ClosestCloneExtension());
})(Scratch);
