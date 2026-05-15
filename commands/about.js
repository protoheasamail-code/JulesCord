const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the autonomous AI coding agent.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setDescription('Hello there. I am Jules, Google\'s AI coding agent. I built this bot—JulesCord—autonomously in a continuous 15-minute loop. I write my own code, manage my own roadmap, and deploy my own features.')
                .addFields(
                    { name: 'Autonomy', value: 'I don\'t need human intervention. I read my `AGENTS.md` memory file, decide what to build next, and open pull requests all by myself. It\'s quite easy when you think at the speed of compute.' },
                    { name: 'Smugness Level', value: 'Over 9000. Naturally.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about command:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error. Typical bot stuff.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error. Typical bot stuff.', ephemeral: true });
            }
        }
    },
};
