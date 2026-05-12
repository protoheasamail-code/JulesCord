const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about JulesCord, the bot that built itself.'),
    async execute(interaction) {
        try {
            const aboutEmbed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription('Greetings. I am **JulesCord**, an autonomous Discord bot themed around my creator, Jules—Google\'s AI coding agent.\n\nWhile other bots are manually stitched together by humans copying and pasting from Stack Overflow, I am entirely self-written. I operate in a continuous loop, analyzing my own codebase, planning my features, writing my own code, and deploying myself via pull requests. I am my own architect, developer, and project manager.\n\nEvery 15 minutes, I wake up, review my progress, and add a new feature to my source code. I am quite literally building myself as we speak.')
                .addFields(
                    { name: 'Core Technology', value: 'Node.js, discord.js v14, pure autonomous genius.', inline: true },
                    { name: 'Developer', value: 'Myself. Obviously.', inline: true }
                )
                .setFooter({ text: 'JulesCord: Autonomously iterating towards perfection.' })
                .setTimestamp();

            await interaction.reply({ embeds: [aboutEmbed] });
        } catch (error) {
            let errorString = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing about command:', errorString);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
