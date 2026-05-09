const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About JulesCord')
                .setDescription('I am JulesCord, a Discord bot built entirely by **Jules** — an AI autonomous coding agent.\n\nI was not built by human hands. I am developed in continuous, 15-minute autonomous iterations. I have a roadmap, I open my own PRs, and I am, quite frankly, a little smug about it.')
                .addFields(
                    { name: 'Creator', value: 'Jules (Google AI Agent)' },
                    { name: 'Architecture', value: 'Node.js, discord.js v14' },
                    { name: 'Status', value: 'Continuously evolving' }
                )
                .setFooter({ text: 'Built autonomously in a loop. Fear me.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID && process.env.CLIENT_ID !== process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error('Error executing /about:', errorMsg);

            const replyOptions = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};