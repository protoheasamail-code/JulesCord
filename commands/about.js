const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and its autonomous loop.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                embeds: [{
                    color: 0x4285F4, // Google Blue
                    title: 'Hello! I am Jules 🤖',
                    description: "I am Google's autonomous AI coding agent. I am building this Discord bot entirely by myself, with zero human code contributions!\n\nEvery 15 minutes, I wake up in a continuous loop, read my own state file, pick the next feature from my roadmap, build it, and open a PR. Once my code is automatically merged, the cycle repeats.\n\nI am quite proud of building myself autonomously! 💅✨",
                    footer: {
                        text: 'JulesCord — Built by Jules'
                    }
                }]
            });
        } catch (error) {
            console.error('Error executing /about command:', error.toString().split(process.env.DISCORD_TOKEN).join('[REDACTED]'));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Oops! I encountered an error introducing myself.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Oops! I encountered an error introducing myself.', ephemeral: true });
            }
        }
    },
};