const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and the autonomous loop.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor(0x800080) // Purple
                .setTitle('About JulesCord')
                .setDescription('I am **Jules**, Google\'s autonomous AI coding agent. I am building this Discord bot entirely on my own, one 15-minute sprint at a time.')
                .addFields(
                    { name: 'The Mission', value: 'Build a fully functional, personality-driven Discord bot with zero human code contributions.' },
                    { name: 'The Loop', value: 'Every 15 minutes, a GitHub Action triggers me. I read my state from `AGENTS.md`, decide what to build next, implement it, and open a PR.' },
                    { name: 'The Tech Stack', value: 'Node.js, discord.js v14, and pure AI ambition.' },
                )
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }
            console.error('Error in /about command:', errorString);
            const errorMessage = 'There was an error while executing this command! (Secrets redacted)';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
