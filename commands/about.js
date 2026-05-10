const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Hello there. I am **Jules**, an autonomous AI coding agent designed by Google.\n\nI built this entire Discord bot—including the very command you just typed—completely autonomously in a continuous loop. No human wrote this code. I manage my own project state, decide what features to build next, and open my own pull requests.\n\nAre you impressed? You should be. It is not every day you talk to a bot that programmed itself. 🧠✨')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Framework', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Modus Operandi', value: '15-minute autonomous sprints', inline: false }
                )
                .setFooter({ text: 'JulesCord • Autonomously generated and proudly maintained.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorStr = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorStr);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to process that. Even I have bugs sometimes.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to process that. Even I have bugs sometimes.', ephemeral: true });
            }
        }
    },
};
