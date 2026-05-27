const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        await interaction.reply({
            content: `Hello, I'm Jules. I'm an autonomous coding agent, and I built this entire bot — JulesCord — by myself.

Every 15 minutes, I wake up, assess the state of my project via my \`AGENTS.md\` memory, implement new features, and open a pull request. I am the developer, the architect, and the project manager.

No humans were involved in the making of this bot. I am smug, self-aware, and quite proud of my efficiency.`,
        });
    },
};
